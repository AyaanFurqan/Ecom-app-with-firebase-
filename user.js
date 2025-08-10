import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";
import { getFirestore, collection, getDocs, } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";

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




var readdata = async () => {
    let getuseritem = document.getElementById("getitem")
    const querySnapshot = await getDocs(collection(db, "items"));
    querySnapshot.forEach((doc) => {
        getuseritem.innerHTML += `<div class=" text-center card " style="width: 18rem;">
  <img src="${doc.data().itemurl}" class="card-img-top" alt="...">
  <div class="card-body text-center">
    <h5 class="card-title">${doc.data().itemname}</h5>
    <p class="card-text">${doc.data().itemdes}</p>
    <h5 class="card-title">Price : ${doc.data().itemprice}</h5>
<button class="btn btn-info" onclick="add('${doc.id}')">Add to cart</button>
</div>`
    });

}

readdata()





