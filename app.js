import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";
import { getFirestore, collection, addDoc, getDocs, doc, deleteDoc, updateDoc } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";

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

let additem = document.getElementById("send")
if (additem) {

    additem.addEventListener('click', async () => {
        let itemname = document.getElementById("itemname")
        let itemdes = document.getElementById("itemdes")
        let itemprice = document.getElementById("itemprice")
        let itemurl = document.getElementById("itemurl")

        try {
            getitem.innerHTML = ""
            const docRef = await addDoc(collection(db, "items"), {
                itemname: itemname.value,
                itemdes: itemdes.value,
                itemprice: itemprice.value,
                itemurl: itemurl.value,
            });
            console.log("Document written with ID: ", docRef.id);
            itemname.value = ""
            itemdes.value = ""
            itemprice.value = ""
            itemurl.value = ""
            readdata()
            readuserdata()
        } catch (e) {
            console.error("Error adding document: ", e);
        }

    })

    let getitem = document.getElementById("items")

    let readdata = async () => {
        getitem.innerHTML = ""
        const querySnapshot = await getDocs(collection(db, "items"));
        querySnapshot.forEach((doc) => {
            getitem.innerHTML += `<div class=" text-center card " style="width: 18rem;">
        <img src="${doc.data().itemurl}" class="card-img-top" alt="...">
        <div class="card-body text-center">
        <h5 class="card-title">${doc.data().itemname}</h5>
        <p class="card-text">${doc.data().itemdes}</p>
        <h5 class="card-title">Price : ${doc.data().itemprice}</h5>
        <button class="btn btn-danger" onclick = del("${doc.id}")> Delete</button>
        <button class = "btn btn-info" onclick = edit("${doc.id}") type="button">edit</button>
        </div>`
        });

    }

    readdata()

    let del = async (i) => {
        getitem.innerHTML = ""
        await deleteDoc(doc(db, "items", i));
        readdata()
    }

    window.del = del

    let edit = async (d) => {
        let eitemname = prompt("Enter item name")
        let eitemdes = prompt("Enter item description")
        let eitemprice = prompt("Enter item price")
        let eitemurl = prompt("Enter item url")

        const cityRef = doc(db, 'items', d);
        await updateDoc(cityRef, {
            itemname: eitemname,
            itemdes: eitemdes,
            itemprice: eitemprice,
            itemurl: eitemurl,

        });
        readdata()
    }

    window.edit = edit
}



let guseritem = document.getElementById("getuseritem");
if (guseritem) {
    let readdata = async () => {
        guseritem.innerHTML = "";
        const querySnapshot = await getDocs(collection(db, "items"));
        querySnapshot.forEach((doc) => {
            guseritem.innerHTML += `
                <div class="text-center card" style="width: 18rem;">
                    <img src="${doc.data().itemurl}" class="card-img-top" alt="...">
                    <div class="card-body text-center">
                        <h5 class="card-title">${doc.data().itemname}</h5>
                        <p class="card-text">${doc.data().itemdes}</p>
                        <h5 class="card-title">Price : ${doc.data().itemprice}</h5>
                        <button class="btn btn-info" onclick="add('${doc.id}')">Add to cart</button>
                    </div>
                </div>`;
        });
    };
    readdata();
}

let addcart = document.getElementById("cs-cart")
let add = (x) => {
    console.log(addcart);
    console.log(x);
};
window.add = add;