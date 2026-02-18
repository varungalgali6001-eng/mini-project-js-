let books = [];

// Generate ID using length + 1 (Option 1)
function makeId() {
  return books.length + 1;
}

function showMessage(text) {
  document.getElementById("message").innerText = text;
}

function renderBooks(arr) {
  if (arr.length === 0) {
    document.getElementById("list").innerHTML = "<p>No books available.</p>";
    return;
  }

  let output = "<table border='1' cellpadding='6'>";
  output += "<tr><th>ID</th><th>Title</th><th>Author</th></tr>";

  for (let i = 0; i < arr.length; i++) {
    output += "<tr>";
    output += "<td>" + arr[i].id + "</td>";
    output += "<td>" + arr[i].title + "</td>";
    output += "<td>" + arr[i].author + "</td>";
    output += "</tr>";
  }

  output += "</table>";

  document.getElementById("list").innerHTML = output;
}

function addBook(title, author) {
  if (title === "" || author === "") {
    showMessage("Please enter title and author.");
    return;
  }

  let duplicate = false;

  for (let i = 0; i < books.length; i++) {
    if (
      books[i].title.toLowerCase() === title.toLowerCase() &&
      books[i].author.toLowerCase() === author.toLowerCase()
    ) {
      duplicate = true;
    }
  }

  if (duplicate) {
    showMessage("This book already exists.");
    return;
  }

  let book = {
    id: makeId(),
    title: title,
    author: author
  };

  books.push(book);

  showMessage("Book added successfully! ID: " + book.id);
  renderBooks(books);
}

function deleteBookById(idText) {
  if (idText === "") {
    showMessage("Enter ID to delete.");
    return;
  }

  let id = Number(idText);
  let found = false;
  let newList = [];

  for (let i = 0; i < books.length; i++) {
    if (books[i].id === id) {
      found = true;
    } else {
      newList.push(books[i]);
    }
  }

  if (found) {
    books = newList;
    showMessage("Book deleted successfully.");
    renderBooks(books);
  } else {
    showMessage("Book not found.");
  }
}

function searchBooks(keyword) {
  if (keyword === "") {
    renderBooks(books);
    showMessage("Showing all books.");
    return;
  }

  keyword = keyword.toLowerCase();
  let results = [];

  for (let i = 0; i < books.length; i++) {
    if (
      books[i].title.toLowerCase().indexOf(keyword) !== -1 ||
      books[i].author.toLowerCase().indexOf(keyword) !== -1
    ) {
      results.push(books[i]);
    }
  }

  showMessage("Search completed.");
  renderBooks(results);
}

// Button connections
window.onload = function () {

  document.getElementById("addBtn").onclick = function () {
    addBook(
      document.getElementById("title").value.trim(),
      document.getElementById("author").value.trim()
    );
    document.getElementById("title").value = "";
    document.getElementById("author").value = "";
  };

  document.getElementById("deleteBtn").onclick = function () {
    deleteBookById(
      document.getElementById("deleteId").value.trim()
    );
    document.getElementById("deleteId").value = "";
  };

  document.getElementById("searchBtn").onclick = function () {
    searchBooks(
      document.getElementById("searchKey").value.trim()
    );
  };

};
