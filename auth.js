import { loadCloudTasks } from "./cloud.js";
import { auth, db } from "./firebase.js";
import {
doc,
setDoc
}
from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";
import {
createUserWithEmailAndPassword,
signInWithEmailAndPassword
}
from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

// Register

const registerBtn=document.getElementById("registerBtn");

if(registerBtn){

registerBtn.addEventListener("click",()=>{

const email=document.getElementById("registerEmail").value;

const password=document.getElementById("registerPassword").value;

createUserWithEmailAndPassword(auth,email,password)

.then(async(userCredential)=>{

const user = userCredential.user;

await setDoc(doc(db,"users",user.uid),{

email:email,

createdAt:new Date().toISOString(),

name:"Eyazharasi"

});

alert("Account Created Successfully!");

window.location.href="login.html";

})

.catch(err=>{

alert(err.message);

});

});

}

// Login

const loginBtn=document.getElementById("loginBtn");

if(loginBtn){

loginBtn.addEventListener("click",()=>{
    console.log("Login button clicked");

const email=document.getElementById("loginEmail").value;

const password=document.getElementById("loginPassword").value;

signInWithEmailAndPassword(auth,email,password)

.then(async ()=>{

    alert("Login Success!");

    const cloudTasks = await loadCloudTasks();

    localStorage.setItem(
        "tasks",
        JSON.stringify(cloudTasks)
    );

    window.location = "index.html";

})

.catch(err=>{

alert(err.message);

});

});

}
import { signOut } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

window.logoutUser = async function () {

    try {

        await signOut(auth);

        alert("✅ Logged Out Successfully");

        window.location.href = "login.html";

    } catch (error) {

        alert(error.message);

    }

};