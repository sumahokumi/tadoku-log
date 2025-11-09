const PASSWORD = "123123";
let books = [];

function login() {
  const input = document.getElementById("password").value;
  if(input === PASSWORD){
    document.getElementById("login-screen").style.display = "none";
    document.getElementById("dashboard").style.display = "block";
    loadBooks();
  } else {
    alert("パスワードが違います");
  }
}

function addBook() {
  const title = document.getElementById("bookTitle").value;
  const yl = document.getElementById("bookYL").value;
  const words = parseInt(document.getElementById("bookWords").value);
  const comment = document.getElementById("bookComment").value;

  if(!title || !yl || !words) {
    alert("タイトル、YL、語数は必須です");
    return;
  }

  const book = {title, yl, words, comment};
  books.push(book);
  localStorage.setItem("books", JSON.stringify(books));
  renderBooks();
  clearForm();
}

function loadBooks() {
  const data = localStorage.getItem("books");
  if(data) books = JSON.parse(data);
  renderBooks();
}

function renderBooks() {
  const list = document.getElementById("bookList");
  list.innerHTML = "";
  let total = 0;
  books.forEach((b, i) => {
    total += b.words;
    const div = document.createElement("div");
    div.className = "book-card";
    div.innerHTML = `<b>${b.title}</b> (YL: ${b.yl}, ${b.words}語)<br>${b.comment} 
                     <button onclick="deleteBook(${i})">削除</button>`;
    list.appendChild(div);
  });
  document.getElementById("totalWords").textContent = total;
}

function deleteBook(index){
  books.splice(index,1);
  localStorage.setItem("books", JSON.stringify(books));
  renderBooks();
}

function clearForm() {
  document.getElementById("bookTitle").value = "";
  document.getElementById("bookYL").value = "";
  document.getElementById("bookWords").value = "";
  document.getElementById("bookComment").value = "";
}
