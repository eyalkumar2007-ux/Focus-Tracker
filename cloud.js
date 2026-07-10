
console.log("☁️ Cloud Loaded");
import { db, auth } from "./firebase.js";
import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  deleteDoc,
  doc
}  from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";
// Save Task
export async function saveTask(task){
    console.log("🔥 saveTask function called");
    const user = auth.currentUser;
    if(!user){
        alert("Please login first");
        return;
    }
    await addDoc(collection(db,"tasks"),{
        uid:user.uid,
        name:task.name,
        category:task.category,
        priority:task.priority,
        description:task.description,
        dueDate:task.dueDate,
        status:task.status,
        createdDate:task.createdDate
    });
    console.log("✅ Task Saved to Firestore");
}
// Load Tasks
export async function loadCloudTasks(){
    const user = auth.currentUser;
    if(!user) return [];
    const q = query(
        collection(db,"tasks"),
        where("uid","==",user.uid)
    );
    const snapshot = await getDocs(q);
    let tasks=[];
    snapshot.forEach((doc)=>{
        tasks.push({
            id:doc.id,
            ...doc.data()
        });
    });
    return tasks;
}
// Delete Task
export async function deleteCloudTask(id){
    await deleteDoc(doc(db,"tasks",id));
}
export async function migrateLocalTasks() {
    const user = auth.currentUser;
    if (!user) {
        alert("Please login first");
        return;
    }
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    for (const task of tasks) {
        await addDoc(collection(db, "tasks"), {
            uid: user.uid,
            name: task.name,
            category: task.category,
            priority: task.priority,
            description: task.description,
            dueDate: task.dueDate,
            status: task.status,
            createdDate: task.createdDate,
            completedDate: task.completedDate || null
        });
    }
    alert("✅ All Local Tasks Migrated Successfully!");
    console.log("✅ Migration Completed");
}
window.saveTask = saveTask;
window.loadCloudTasks = loadCloudTasks;
  
window.deleteCloudTask = deleteCloudTask;
window.migrateLocalTasks = migrateLocalTasks;