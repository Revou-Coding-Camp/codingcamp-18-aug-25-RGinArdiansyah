console.log("hello world");

let listTodo = [];

// Validasi
 function validateForm() {
     const taskinput = document.getElementById("task-input");
     const duedateinput = document.getElementById("due-date-input");

     if (taskinput.value === "" || duedateinput.value === "" ) {
         alert("Kegiatan Tidak Boleh Kosong");
     }
     else {
         addTodo(taskinput.value, duedateinput.value);
     }
  }

// Tambah kegiatan
  function addTodo(task,duedate) {
     listTodo.push({
        task : task,
        dueDate : duedate
     });
     console.log("Tugas Ditambahkan ", task);
     console.log(listTodo);

     renderTodoList();
 }

// Render todo list
 function renderTodoList() {    
     const tasklist = document.getElementById("todo-list");
     tasklist.innerHTML = ""; 

     for (let i = 0; i < listTodo.length; i++) {
         tasklist.innerHTML += `<li class="border-b py-2">${listTodo[i].task} - Tanggal: ${listTodo[i].dueDate}</li>`;
     }
 }

//  Hapus semua
function deleteAll() {
    listTodo = [];
    renderTodoList();
    console.log("Semua Tugas Dihapus");
}
