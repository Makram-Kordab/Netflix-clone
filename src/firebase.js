import { initializeApp } from "firebase/app";
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { addDoc, collection, getFirestore } from "firebase/firestore";
import { toast } from "react-toastify";


const firebaseConfig = {
  apiKey: "AIzaSyBITI-cWkd8HWUOEizvNVqB-CERGE71WOk",
  authDomain: "netflixclone-63717.firebaseapp.com",
  projectId: "netflixclone-63717",
  storageBucket: "netflixclone-63717.firebasestorage.app",
  messagingSenderId: "1063599278426",
  appId: "1:1063599278426:web:25ca3c363a014b8a6d0b63"
};


const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const signup = async (name, email, password) => {
    try {
        const trimmedName = name?.trim();
        const trimmedEmail = email?.trim();
        const trimmedPassword = password?.trim();
        
        if (!trimmedName) {
            console.log("Name must not be empty");
        }
        if (!trimmedEmail) {
            console.log("Email must not be empty");
        }
        if (!trimmedPassword) {
            console.log("Password must not be empty");
        }
        if (trimmedPassword.length < 6) {
            console.log("Password should be at least 6 characters");
        }


        const res = await createUserWithEmailAndPassword(auth, trimmedEmail, trimmedPassword);
        const user = res.user;
        await addDoc(collection(db, "users"), {  
            uid: user.uid,
            name: trimmedName,
            authProvider: "local",
            email: trimmedEmail
        });

    } catch (error) {
        console.error("Signup error:", error);
        toast.error(error.code.split('/')[1].split('-').join(" "));
    }
};

const login = async(email, password)=>{
    try {
        await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
        console.log(error);
        toast.error(error.code.split('/')[1].split('-').join(" "));
    }
}

const logout = ()=>{
    signOut(auth);
}

export{auth, db, login, signup, logout}