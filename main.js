const STORAGE_KEY = "BOOKSHELF_APP";
let books = [];
function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
}

function loadData() {
  const data = localStorage.getItem(STORAGE_KEY);
  if (data) {
    books = JSON.parse(data);
  }
  renderBooks();
}

function generateId() {
  return new Date().getTime();
}

function renderBooks() {
  const incompleteList = document.getElementById("incompleteBookList");
  const completeList = document.getElementById("completeBookList");

  incompleteList.innerHTML = "";
  completeList.innerHTML = "";

  for (const book of books) {
    const bookElement = createBookElement(book);
    if (book.isComplete) {
      completeList.append(bookElement);
    } else {
      incompleteList.append(bookElement);
    }
  }
}

function createBookElement(book) {
  const container = document.createElement("div");
  container.setAttribute("data-bookid", book.id);
  container.setAttribute("data-testid", "bookItem");

  const title = document.createElement("h3");
  title.setAttribute("data-testid", "bookItemTitle");
  title.textContent = book.title;

  const author = document.createElement("p");
  author.setAttribute("data-testid", "bookItemAuthor");
  author.textContent = `Penulis: ${book.author}`;

  const year = document.createElement("p");
  year.setAttribute("data-testid", "bookItemYear");
  year.textContent = `Tahun: ${book.year}`;

  const buttonContainer = document.createElement("div");

  const toggleButton = document.createElement("button");
  toggleButton.setAttribute("data-testid", "bookItemIsCompleteButton");
  toggleButton.textContent = book.isComplete
    ? "Belum selesai dibaca"
    : "Selesai dibaca";

  toggleButton.addEventListener("click", () => toggleStatus(book.id));

  const deleteButton = document.createElement("button");
  deleteButton.setAttribute("data-testid", "bookItemDeleteButton");
  deleteButton.textContent = "Hapus Buku";

  deleteButton.addEventListener("click", () => deleteBook(book.id));

  const editButton = document.createElement("button");
  editButton.setAttribute("data-testid", "bookItemEditButton");
  editButton.textContent = "Edit Buku";

  editButton.addEventListener("click", () => editBook(book.id));

  buttonContainer.append(toggleButton, deleteButton, editButton);
  container.append(title, author, year, buttonContainer);

  return container;
}

function addBook(title, author, year, isComplete) {
  const newBook = {
    id: generateId(),
    title,
    author,
    year: Number(year),
    isComplete,
  };

  books.push(newBook);
  saveData();
  renderBooks();
}

function toggleStatus(id) {
  const book = books.find((b) => b.id == id);
  book.isComplete = !book.isComplete;
  saveData();
  renderBooks();
}

function deleteBook(id) {
  books = books.filter((b) => b.id != id);
  saveData();
  renderBooks();
}

function editBook(id) {
  const book = books.find((b) => b.id == id);

  document.getElementById("bookFormTitle").value = book.title;
  document.getElementById("bookFormAuthor").value = book.author;
  document.getElementById("bookFormYear").value = book.year;
  document.getElementById("bookFormIsComplete").checked = book.isComplete;

  deleteBook(id);
}
document.getElementById("bookForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const title = document.getElementById("bookFormTitle").value;
  const author = document.getElementById("bookFormAuthor").value;
  const year = document.getElementById("bookFormYear").value;
  const isComplete = document.getElementById("bookFormIsComplete").checked;

  addBook(title, author, year, isComplete);
  this.reset();
});

document.getElementById("searchBook").addEventListener("submit", function (e) {
  e.preventDefault();

  const keyword = document
    .getElementById("searchBookTitle")
    .value.toLowerCase();

  const filtered = books.filter((book) =>
    book.title.toLowerCase().includes(keyword)
  );

  const incompleteList = document.getElementById("incompleteBookList");
  const completeList = document.getElementById("completeBookList");

  incompleteList.innerHTML = "";
  completeList.innerHTML = "";

  for (const book of filtered) {
    const bookElement = createBookElement(book);
    if (book.isComplete) {
      completeList.append(bookElement);
    } else {
      incompleteList.append(bookElement);
    }
  }
});

document.addEventListener("DOMContentLoaded", loadData);