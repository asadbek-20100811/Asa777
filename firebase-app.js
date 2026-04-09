import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
import {
  browserLocalPersistence,
  createUserWithEmailAndPassword,
  getAuth,
  setPersistence,
  signInWithEmailAndPassword,
  signOut,
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";
import {
  collection,
  doc,
  getDoc,
  getDocs,
  getFirestore,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from "https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js";

const config = window.FIREBASE_CONFIG;

window.firebaseReady = (async () => {
  if (!config || !config.apiKey || String(config.apiKey).includes("YOUR_")) {
    return null;
  }

  const app = initializeApp(config);
  const auth = getAuth(app);
  const db = getFirestore(app);

  await setPersistence(auth, browserLocalPersistence);

  async function ensureUserDoc(user, profile = {}) {
    const userRef = doc(db, "users", user.uid);
    const snapshot = await getDoc(userRef);

    if (!snapshot.exists()) {
      const payload = {
        uid: user.uid,
        email: user.email || "",
        name: profile.name || user.displayName || (user.email || "User").split("@")[0],
        premium: Boolean(profile.premium),
        plan: profile.plan || (profile.premium ? "premium" : "free"),
        createdAt: serverTimestamp(),
      };
      await setDoc(userRef, payload);
      return payload;
    }

    return snapshot.data();
  }

  async function getProfileByUid(uid) {
    const snapshot = await getDoc(doc(db, "users", uid));
    return snapshot.exists() ? snapshot.data() : null;
  }

  return {
    available: true,
    async signup({ name, email, password, premium = false, plan = "free" }) {
      const credential = await createUserWithEmailAndPassword(auth, email, password);
      const profile = await ensureUserDoc(credential.user, {
        name,
        premium,
        plan: premium ? "premium" : plan,
      });

      return {
        uid: credential.user.uid,
        name: profile.name,
        email: credential.user.email || email,
        premium: Boolean(profile.premium),
        plan: profile.plan || (profile.premium ? "premium" : "free"),
      };
    },
    async login({ email, password }) {
      const credential = await signInWithEmailAndPassword(auth, email, password);
      const profile = await ensureUserDoc(credential.user);

      return {
        uid: credential.user.uid,
        name: profile.name,
        email: credential.user.email || email,
        premium: Boolean(profile.premium),
        plan: profile.plan || (profile.premium ? "premium" : "free"),
      };
    },
    async logout() {
      await signOut(auth);
    },
    async getUsers() {
      const snapshot = await getDocs(collection(db, "users"));
      return snapshot.docs
        .map((item) => item.data())
        .sort((a, b) => {
          const nameA = String(a.name || "").toLowerCase();
          const nameB = String(b.name || "").toLowerCase();
          return nameA.localeCompare(nameB, "en");
        });
    },
    async setUserPremium(email, premium) {
      const usersQuery = query(collection(db, "users"), where("email", "==", email));
      const snapshot = await getDocs(usersQuery);

      if (snapshot.empty) {
        return;
      }

      const target = snapshot.docs[0];
      await updateDoc(target.ref, {
        premium: Boolean(premium),
        plan: premium ? "premium" : "free",
      });
    },
    async getCurrentSessionProfile() {
      const user = auth.currentUser;
      if (!user) {
        return null;
      }

      const profile = (await getProfileByUid(user.uid)) || {};
      return {
        uid: user.uid,
        name: profile.name || (user.email || "User").split("@")[0],
        email: user.email || profile.email || "",
        premium: Boolean(profile.premium),
        plan: profile.plan || (profile.premium ? "premium" : "free"),
      };
    },
  };
})().catch((error) => {
  console.error("Firebase init error:", error);
  return null;
});
