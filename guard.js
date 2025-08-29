const byId = (id) => document.getElementById(id);
async function signUp(e) {
e?.preventDefault();
const email = byId('email').value.trim();
const password = byId('password').value;
const displayName = byId('displayName').value.trim();
if (!email || !password) return toast('Please enter email & password');
try {
const cred = await auth.createUserWithEmailAndPassword(email, password);
await cred.user.updateProfile({ displayName });
// create user profile doc
await db.collection('users').doc(cred.user.uid).set({
email,
displayName: displayName || null,
role: 'user', // simple role field for future use
createdAt: firebase.firestore.FieldValue.serverTimestamp(),
lastLoginAt: firebase.firestore.FieldValue.serverTimestamp()
});
location.href = 'dashboard.html';
} catch (err) {
toast(err.message);
}
}
async function signIn(e) {
e?.preventDefault();
const email = byId('email').value.trim();
const password = byId('password').value;
if (!email || !password) return toast('Please enter email & password');
try {
const cred = await auth.signInWithEmailAndPassword(email, password);
// update last login
await db.collection('users').doc(cred.user.uid).update({
lastLoginAt: firebase.firestore.FieldValue.serverTimestamp()
});
location.href = 'dashboard.html';
} catch (err) {
toast(err.message);
}
}
async function signOut() {
await auth.signOut();
location.href = 'index.html';
}
// Tiny toast
function toast(msg) {
const t = document.createElement('div');
t.textContent = msg;
t.className = 'fixed bottom-4 left-1/2 -translate-x-1/2 bg-gray-900 textwhite px-4 py-2 rounded-xl shadow';
document.body.appendChild(t);
setTimeout(() => t.remove(), 2500);
}
// UI switches
function toggleMode(to = 'login') {
const isRegister = to === 'register';
byId('displayNameWrap').style.display = isRegister ? 'block' : 'none';
byId('submitLogin').style.display = isRegister ? 'none' : 'inline-flex';
byId('submitRegister').style.display= isRegister ? 'inline-flex' : 'none';
byId('switchToLogin').classList.toggle('hidden', !isRegister);
byId('switchToRegister').classList.toggle('hidden', isRegister);
}
window.authHandlers = { signIn, signUp, signOut, toggleMode };