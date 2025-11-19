const { indexedDB } = require("fake-indexeddb");

function openDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open("EmployeeDB", 1);

    request.onupgradeneeded = function (event) {
      const db = event.target.result;

      // Create a "table" only once
      if (!db.objectStoreNames.contains("employees")) {
        db.createObjectStore("employees", {
          keyPath: "id",
          autoIncrement: true
        });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}






async function addEmployee(employee) {
  const db = await openDB();
  const tx = db.transaction("employees", "readwrite");
  const store = tx.objectStore("employees");

  store.add(employee);

  tx.oncomplete = () => console.log("Employee added!");
}


addEmployee({
  name: "Shubham",
  age: 22,
  skills: ["Java", "React"]
});




async function getEmployees() {
  const db = await openDB();
  const tx = db.transaction("employees", "readonly");
  const store = tx.objectStore("employees");

  return new Promise((resolve, reject) => {
    const req = store.getAll();
    req.onsuccess = () => resolve(req.result);
    req.onerror = reject;
  });
}


(async () => {
  await addEmployee({
    name: "Ethernos",
    age: 21,
    skills: ["JavaScript", "Devops"]
  });

  const data = await getEmployees();
  console.log("All Employees:", data);
})();