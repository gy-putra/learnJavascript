let todos = []; // Array untuk simpan todo

// Ambil elemen DOM
const todoInput = document.getElementById("todoInput");
const btnTambah = document.getElementById("btnTambah");
const todoList = document.getElementById("todoList");

// TODO: fungsi logika kamu isi sendiri
function tambahTodo(nama, todos) {
    let todoBaru = { nama: nama, selesai: false };
    
    todos.push(todoBaru);
    return todos;
}

// Hapus todo
function hapusTodo(index, todos) {
    console.log(index);
  todos.splice(index, 1); // hapus 1 elemen sesuai index
  return todos;
}

function toggleSelesai(index, todos) {
    // 👉 isi logika untuk tandai selesai/tidak
    return todos;
}

// Event Tambah
btnTambah.addEventListener("click", () => {
    let nama = todoInput.value.trim();
    if (!nama) return;
    todos = tambahTodo(nama, todos);
    render();
    todoInput.value = "";
});

// Render daftar todo ke UI
function render() {
    todoList.innerHTML = "";
    todos.forEach((todo, i) => {
    let li = document.createElement("li");
    li.className = "flex justify-between items-center p-2 border rounded-lg";

    let span = document.createElement("span");
    span.textContent = todo.nama;
    if (todo.selesai) {
        span.classList.add("line-through", "text-gray-500");
    }
    span.addEventListener("click", () => {
        todos = toggleSelesai(i, todos);
        render();
    });

    let btn = document.createElement("button");
    btn.textContent = "❌";
    btn.className = "text-red-500 hover:text-red-700";
    btn.addEventListener("click", () => {
        todos = hapusTodo(i, todos);
        render();
    });

    li.appendChild(span);
    li.appendChild(btn);
    todoList.appendChild(li);
    });
}