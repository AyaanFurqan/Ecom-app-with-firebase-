import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, sendEmailVerification } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
import { getAnalytics, logEvent } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-analytics.js";
const firebaseConfig = {
    apiKey: "AIzaSyDrjAyfh_E0NHbAsWwUFTcoH2yEbpkFobE",
    authDomain: "ecom-app-3cc98.firebaseapp.com",
    projectId: "ecom-app-3cc98",
    storageBucket: "ecom-app-3cc98.firebasestorage.app",
    messagingSenderId: "857594616456",
    appId: "1:857594616456:web:4bca192f9ba46928e09d3d"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const analytics = getAnalytics(app);


let subbtn = document.getElementById("submit")
if (subbtn) {

    subbtn.addEventListener("click", () => {



        let email = document.getElementById("semail").value.trim()
        let password = document.getElementById("spass").value.trim()



        createUserWithEmailAndPassword(auth, email, password)
            .then((userCredential) => {
                const user = userCredential.user;
                console.log(user)
                sendEmailVerification(user);
                email = ""
                password = ""
                Swal.fire({
                    title: "Signup successful",
                    icon: "success",
                    draggable: false
                });
                window.location.href = "./login.html";

            })
            .catch((error) => {
                const errorCode = error.code;
                const errorMessage = error.message;
                email = ""
                password = ""
                Swal.fire({
                    title: "Something went wrong",
                    icon: "error",
                    draggable: false
                });
                console.log(errorCode, errorMessage)
            });
    })
}

let lbtn = document.getElementById("loginbtn")
if (lbtn) {

    lbtn.addEventListener('click', () => {
        let email = document.getElementById("lemail").value.trim()
        let password = document.getElementById("lpass").value.trim()
        if (email == "ayaanfurqan@gmail.com" && password == 123456) {
            window.location.href = "/Admin.html"
            Swal.fire({
                title: "Admin Login success",
                icon: "success",
                draggable: false
            });
        }
        else {


            signInWithEmailAndPassword(auth, email, password)
                .then((userCredential) => {
                    Swal.fire({
                        title: " Login success",
                        icon: "success",
                        draggable: false
                    });
                    email = ""
                    password = ""
                    const user = userCredential.user;
                    console.log(`${user.email} login success`)
                    location.href = '/userdashboard.html'
                })
                .catch((error) => {
                    Swal.fire({
                        title: "Something went Wrong",
                        icon: "error",
                        draggable: false
                    });
                    email = ""
                    password = ""
                    const errorCode = error.code;
                    const errorMessage = error.message;
                });
        }
    })
}

logEvent(analytics, 'notification_received');



