import { firebaseConfig } from './config/firebase_config.js'
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-app.js";
import { getFirestore, collection, where, getDocs, query, doc, setDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/13.0.0/firebase-firestore.js";

const app = initializeApp(firebaseConfig)
const db = getFirestore(app)

const catName = document.getElementById("catName")
const catBtn = document.getElementById("catBtn")
let cat = document.getElementById("cat")

catBtn.addEventListener("click", addNewCategory)


async function addNewCategory() {
    const CategoryRef = doc(collection(db, "Category"));
    await setDoc(CategoryRef, {
        categoryName: catName.value,
        categoryKey: CategoryRef.id,
        createdAt: serverTimestamp()
    })
   
    getAllCategory()

}

async function getAllCategory() {
    const CategoryRef = collection(db, "Category");
    const data = await getDocs(CategoryRef)
    console.log(data.docs)
    cat.innerHTML = `
     <tr>
                    <th>S.no</th>
                    <th>Category Name</th>

                    <th>Status</th>
                </tr>
    `
    var index = 1;
    for (var value of data.docs) {
        console.log(value.data())
        cat.innerHTML += `
         <tr>
                    <th>${index}</th>
                    <th>${value.data()["categoryName"]}</th>

                    <th>Status</th>
                </tr>
        `
        index+=1;

    }

}

getAllCategory()