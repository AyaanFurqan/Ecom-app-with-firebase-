import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyDrjAyfh_E0NHbAsWwUFTcoH2yEbpkFobE",
    authDomain: "ecom-app-3cc98.firebaseapp.com",
    projectId: "ecom-app-3cc98",
    storageBucket: "ecom-app-3cc98.firebasestorage.app",
    messagingSenderId: "857594616456",
    appId: "1:857594616456:web:4bca192f9ba46928e09d3d"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

let items = document.getElementById("items")

let additem = document.getElementById("send")

additem.addEventListener('click', async() => {
    let itemname = document.getElementById("itemname").value
    let itemdes = document.getElementById("itemdes").value
    let itemprice = document.getElementById("itemprice").value
    let itemurl = document.getElementById("itemurl").value

    try {
        const docRef = await addDoc(collection(db, "items"), {
          itemname,
          itemdes,
          itemprice,
          itemurl,
        });
        console.log("Document written with ID: ", docRef.id);
    } catch (e) {
        console.error("Error adding document: ", e);
    }

})
