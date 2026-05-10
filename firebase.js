// ─── Firebase Setup ───────────────────────────────────────────────────────────

import { initializeApp }                          from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js';
import { getAuth, createUserWithEmailAndPassword,
         signInWithEmailAndPassword, signOut,
         onAuthStateChanged, updateProfile }       from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js';
import { getFirestore, doc, setDoc, getDoc,
         collection, getDocs,
         serverTimestamp }                         from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js';

const firebaseConfig = {
  apiKey:            'AIzaSyAo3Qc9pllt_EEXZz2LJTShGPE9tEfD544',
  authDomain:        'cogniquest-25256.firebaseapp.com',
  projectId:         'cogniquest-25256',
  storageBucket:     'cogniquest-25256.firebasestorage.app',
  messagingSenderId: '332756328075',
  appId:             '1:332756328075:web:d8db00db3f495e53babe8e',
  measurementId:     'G-5MTB5FM22Q'
};

const app  = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db   = getFirestore(app);

// ─── Auth State ───────────────────────────────────────────────────────────────

// Expose current user globally so script.js can read it synchronously
window._currentUser = null;

onAuthStateChanged(auth, user => {
  window._currentUser = user || null;
});

function getCurrentUser() {
  return auth.currentUser ? auth.currentUser.displayName : null;
}

// ─── Signup ───────────────────────────────────────────────────────────────────

async function signupUser(email, username, password) {
  // Validate username format
  if (!/^[a-zA-Z0-9_]{3,20}$/.test(username)) {
    return { success: false, message: 'Username must be 3–20 characters (letters, numbers, underscores).' };
  }
  if (password.length < 6) {
    return { success: false, message: 'Password must be at least 6 characters.' };
  }

  try {
    // Check username is not already taken
    const usernameDoc = await getDoc(doc(db, 'usernames', username.toLowerCase()));
    if (usernameDoc.exists()) {
      return { success: false, message: 'Username already taken.' };
    }

    // Create Firebase Auth account
    const cred = await createUserWithEmailAndPassword(auth, email, password);

    // Set displayName to username
    await updateProfile(cred.user, { displayName: username });

    // Write profile and username reservation BEFORE allowing auth state to propagate
    await setDoc(doc(db, 'users', cred.user.uid), {
      username,
      email:     email.toLowerCase(),
      createdAt: serverTimestamp()
    });

    await setDoc(doc(db, 'usernames', username.toLowerCase()), {
      uid: cred.user.uid
    });

    // Sign out immediately so onAuthStateChanged doesn't redirect to courses
    // before the username doc is saved — user will log in manually
    await signOut(auth);

    return { success: true };

  } catch (err) {
    if (err.code === 'auth/email-already-in-use') {
      return { success: false, message: 'An account with that email already exists.' };
    }
    if (err.code === 'auth/invalid-email') {
      return { success: false, message: 'Please enter a valid email address.' };
    }
    return { success: false, message: err.message };
  }
}

// ─── Login ────────────────────────────────────────────────────────────────────

async function loginUser(identifier, password) {
  let email = identifier;

  // If identifier doesn't look like an email, resolve username → email via Firestore
  if (!identifier.includes('@')) {
    try {
      const usernameDoc = await getDoc(doc(db, 'usernames', identifier.toLowerCase()));
      if (!usernameDoc.exists()) {
        return { success: false, message: 'No account found with that email or username.' };
      }
      const uid     = usernameDoc.data().uid;
      const userDoc = await getDoc(doc(db, 'users', uid));
      if (!userDoc.exists()) {
        return { success: false, message: 'No account found with that email or username.' };
      }
      email = userDoc.data().email;
    } catch (err) {
      return { success: false, message: `Username lookup failed (${err.code || err.message}). Please sign in with your email for now.` };
    }
  }

  try {
    await signInWithEmailAndPassword(auth, email, password);
    return { success: true };
  } catch (err) {
    if (err.code === 'auth/user-not-found'   ||
        err.code === 'auth/invalid-credential' ||
        err.code === 'auth/invalid-email') {
      return { success: false, message: 'No account found with that email or username.' };
    }
    if (err.code === 'auth/wrong-password') {
      return { success: false, message: 'Incorrect password.' };
    }
    return { success: false, message: err.message };
  }
}

// ─── Logout ───────────────────────────────────────────────────────────────────

async function logoutUser() {
  await signOut(auth);
}

// ─── Score Storage ────────────────────────────────────────────────────────────

async function saveScore(username, courseId, scoreData) {
  const user = auth.currentUser;
  if (!user) return;

  const userRef    = doc(db, 'users', user.uid);
  const userSnap   = await getDoc(userRef);
  const userData   = userSnap.exists() ? userSnap.data() : {};

  // Update best score if this is better
  const currentBest = (userData.bestScores || {})[courseId];
  const isNewBest   = !currentBest || scoreData.score > currentBest.score;

  const updateData = {
    [`scores.${courseId}`]: [
      ...((userData.scores || {})[courseId] || []),
      scoreData
    ]
  };

  if (isNewBest) {
    updateData[`bestScores.${courseId}`] = scoreData;

    // Also write to global leaderboard collection so all users can see it
    await setDoc(doc(db, 'leaderboards', courseId, 'entries', user.uid), {
      username,
      score:   scoreData.score,
      correct: scoreData.correct,
      total:   scoreData.total,
      time:    scoreData.time,
      date:    scoreData.date,
      updatedAt: serverTimestamp()
    });
  }

  await setDoc(userRef, updateData, { merge: true });
}

// ─── Personal Best ────────────────────────────────────────────────────────────

async function getPersonalBest(username, courseId) {
  const user = auth.currentUser;
  if (!user) return null;
  try {
    const userSnap = await getDoc(doc(db, 'users', user.uid));
    if (!userSnap.exists()) return null;
    return (userSnap.data().bestScores || {})[courseId] || null;
  } catch {
    return null;
  }
}

// ─── Leaderboard ─────────────────────────────────────────────────────────────

async function getCourseLeaderboard(courseId) {
  try {
    const snap = await getDocs(
      collection(db, 'leaderboards', courseId, 'entries')
    );
    const entries = snap.docs.map(d => ({ ...d.data() }));
    // Sort by score desc, then time asc — done in JS to avoid needing a composite index
    return entries.sort((a, b) => b.score - a.score || a.time - b.time);
  } catch (err) {
    console.error('Leaderboard fetch error:', err);
    return [];
  }
}

// ─── Expose to global scope (script.js is not a module so needs window access) ─

window.getCurrentUser      = getCurrentUser;
window.signupUser          = signupUser;
window.loginUser           = loginUser;
window.logoutUser          = logoutUser;
window.saveScore           = saveScore;
window.getPersonalBest     = getPersonalBest;
window.getCourseLeaderboard = getCourseLeaderboard;
window.showScreen          = showScreen;

// ─── Screen Management ────────────────────────────────────────────────────────

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.style.display = 'none');
  const el = document.getElementById(id);
  if (el) el.style.display = 'flex';
}

// ─── Boot ─────────────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {

  // ── Signup form ──────────────────────────────────────────────────
  const signupForm = document.getElementById('signupForm');
  if (signupForm) {
    signupForm.addEventListener('submit', async e => {
      e.preventDefault();
      const email    = document.getElementById('signupEmail').value.trim();
      const username = document.getElementById('signupUsername').value.trim();
      const password = document.getElementById('signupPassword').value;
      const confirm  = document.getElementById('signupConfirmPassword').value;
      const msg      = document.getElementById('signupMessage');
      const btn      = signupForm.querySelector('button[type="submit"]');

      if (password !== confirm) {
        msg.textContent = 'Passwords do not match.';
        msg.style.color = 'var(--wrong)';
        document.getElementById('signupConfirmPassword').focus();
        return;
      }

      btn.disabled    = true;
      btn.textContent = 'Creating account…';

      const result = await signupUser(email, username, password);

      btn.disabled    = false;
      btn.textContent = 'Create Account';

      if (result.success) {
        msg.textContent = 'Account created! Please log in.';
        msg.style.color = 'var(--correct)';
        setTimeout(() => showScreen('loginScreen'), 1200);
      } else {
        msg.textContent = result.message;
        msg.style.color = 'var(--wrong)';
      }
    });
  }

  // ── Login form ───────────────────────────────────────────────────
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    // Pre-fill saved identifier if remember me was used
    const saved = localStorage.getItem('cqRememberedUser');
    if (saved) {
      const input = document.getElementById('loginUsername');
      if (input) input.value = saved;
      const chk = document.getElementById('rememberMe');
      if (chk) chk.checked = true;
    }

    loginForm.addEventListener('submit', async e => {
      e.preventDefault();
      const identifier = document.getElementById('loginUsername').value.trim();
      const password   = document.getElementById('loginPassword').value;
      const remember   = document.getElementById('rememberMe').checked;
      const msg        = document.getElementById('loginMessage');
      const btn        = loginForm.querySelector('button[type="submit"]');

      btn.disabled    = true;
      btn.textContent = 'Logging in…';

      const result = await loginUser(identifier, password);

      btn.disabled    = false;
      btn.textContent = 'Log In';

      if (result.success) {
        if (remember) {
          localStorage.setItem('cqRememberedUser', identifier);
        } else {
          localStorage.removeItem('cqRememberedUser');
        }
        msg.textContent = '';
        // Don't call renderCourseCards here — onAuthStateChanged will fire
        // automatically after signIn and handle the screen + card rendering
      } else {
        msg.textContent = result.message;
        msg.style.color = 'var(--wrong)';
      }
    });
  }

  // ── Switch links ─────────────────────────────────────────────────
  const toLogin  = document.getElementById('toLogin');
  const toSignup = document.getElementById('toSignup');
  if (toLogin)  toLogin.addEventListener('click',  e => { e.preventDefault(); showScreen('loginScreen'); });
  if (toSignup) toSignup.addEventListener('click', e => { e.preventDefault(); showScreen('signupScreen'); });

  // ── Sign-out buttons ─────────────────────────────────────────────
  document.querySelectorAll('.signOutBtn').forEach(btn => {
    btn.addEventListener('click', async () => {
      await logoutUser();
      showScreen('loginScreen');
    });
  });

  // ── Auth state — decide initial screen ───────────────────────────
  // Use a small poll to wait for script.js (renderCourseCards) to be ready
  // since ES modules and regular scripts load independently
  onAuthStateChanged(auth, user => {
    if (user) {
      showScreen('courseSelectScreen');
      waitForRenderCourseCards();
    } else {
      showScreen('signupScreen');
    }
  });
});

function waitForRenderCourseCards(attempts = 0) {
  if (typeof renderCourseCards === 'function') {
    renderCourseCards();
  } else if (attempts < 20) {
    setTimeout(() => waitForRenderCourseCards(attempts + 1), 100);
  }
}
