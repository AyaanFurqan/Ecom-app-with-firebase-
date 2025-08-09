import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";
import { getFirestore, collection, addDoc, getDocs, doc, deleteDoc, updateDoc, getDoc } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";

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

let currentEditId = null;
let getitem = document.getElementById("items");

// Add Item
document.getElementById("send").addEventListener('click', async () => {
    let itemname = document.getElementById("itemname");
    let itemdes = document.getElementById("itemdes");
    let itemprice = document.getElementById("itemprice");
    let itemurl = document.getElementById("itemurl");

    try {
        await addDoc(collection(db, "items"), {
            itemname: itemname.value,
            itemdes: itemdes.value,
            itemprice: itemprice.value,
            itemurl: itemurl.value,
        });

        itemname.value = "";
        itemdes.value = "";
        itemprice.value = "";
        itemurl.value = "";

        readdata();
    } catch (e) {
        console.error("Error adding document: ", e);
    }
});

// Read Items
let readdata = async () => {
    getitem.innerHTML = "";
    const querySnapshot = await getDocs(collection(db, "items"));
    querySnapshot.forEach((docSnap) => {
        let data = docSnap.data();
        getitem.innerHTML += `
            <div class="text-center card m-2" style="width: 18rem;">
                <img src="${data.itemurl}" class="card-img-top" alt="...">
                <div class="card-body text-center">
                    <h5 class="card-title">${data.itemname}</h5>
                    <p class="card-text">${data.itemdes}</p>
                    <h5 class="card-title">Price: ${data.itemprice}</h5>
                    <button class="btn btn-danger" onclick="del('${docSnap.id}')">Delete</button>
                    <button class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#exampleModal" onclick="openEditModal('${docSnap.id}')">Edit</button>
                </div>
            </div>
        `;
    });
};

readdata();

// Delete Item
let del = async (id) => {
    await deleteDoc(doc(db, "items", id));
    readdata();
};
window.del = del;

// Open Edit Modal
let openEditModal = async (id) => {
    currentEditId = id;
    const docRef = doc(db, "items", id);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
        let data = docSnap.data();
        document.getElementById("edititemname").value = data.itemname;
        document.getElementById("edititemdes").value = data.itemdes;
        document.getElementById("edititemprice").value = data.itemprice;
        document.getElementById("edititemurl").value = data.itemurl;
    }
};
window.openEditModal = openEditModal;

// Save Edited Item
let saveEdit = async () => {
    let eitemname = document.getElementById("edititemname").value;
    let eitemdes = document.getElementById("edititemdes").value;
    let eitemprice = document.getElementById("edititemprice").value;
    let eitemurl = document.getElementById("edititemurl").value;

    if (currentEditId) {
        const cityRef = doc(db, 'items', currentEditId);
        await updateDoc(cityRef, {
            itemname: eitemname,
            itemdes: eitemdes,
            itemprice: eitemprice,
            itemurl: eitemurl,
        });
        readdata();
    }
};
window.saveEdit = saveEdit;
