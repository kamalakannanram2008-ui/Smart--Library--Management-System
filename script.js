let books = [];
let issued = 0;

function addBook() {
    const name = document.getElementById("bookName").value;
    const author = document.getElementById("author").value;

    if (!name || !author) {
        alert("Please enter book details");
        return;
    }

    books.push({name, author});

    displayBooks();

    document.getElementById("bookName").value = "";
    document.getElementById("author").value = "";
}

function displayBooks() {
    const list = document.getElementById("bookList");
    list.innerHTML = "";

    books.forEach((book, index) => {
        const li = document.createElement("li");
        li.textContent = `${book.name} - ${book.author}`;
        list.appendChild(li);
    });

    document.getElementById("totalBooks").textContent =
        books.length;

    document.getElementById("issuedBooks").textContent =
        issued;

    document.getElementById("availableBooks").textContent =
        books.length - issued;
}
