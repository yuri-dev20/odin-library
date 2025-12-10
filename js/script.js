const wrapper = document.querySelector(".wrapper");
const dialogBook = document.querySelector("#add-book-dialog");
const showAddBook = document.querySelector("#add-btn");
const bookAuthor = document.querySelector("#book-author");
const bookTitle = document.querySelector("#book-title");
const bookPages = document.querySelector("#book-pages");
const addNewBook = document.querySelector("#add-new-book");

const libraryTable = document.querySelector("#library-display");

const library = [];
let id = 0;

showAddBook.addEventListener("click", showNewBookDialog);
addNewBook.addEventListener("click", (e) => {
    e.preventDefault();
    addBookToLibrary();
    dialogBook.close();
})
dialogBook.addEventListener("click", (e) => {
    // Checks if the user clicked on elements inside the target if not closes the dialog window
    if(!wrapper.contains(e.target)) {
        dialogBook.close();
    }
})

function showNewBookDialog() {
    dialogBook.showModal();
}

function Book(id, author, title, pages, uuid) {
    if (!new.target) {
        throw new Error("You must use the 'new' operator to call the constructor");
    }
    
    this.id = id;
    this.author = author;
    this.title = title;
    this.pages = pages;
    this.uuid = uuid;
}

function addBookToLibrary() {
    const author = bookAuthor.value;
    const title = bookAuthor.value;
    const pages = bookPages.value;
    const uuid = crypto.randomUUID();

    const newBook = new Book(id += 1, author, title, pages, uuid);

    library.push(newBook);
    showBooks();
}

function displayBook(id, author, title, pages) {
    const tBody = document.querySelector(".books");
    const newRow = document.createElement("tr");
    const tdDeleteBtn = document.createElement("td");

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "X";
    deleteBtn.classList.add("cancel-btn");
    tdDeleteBtn.appendChild(deleteBtn);

    newRow.innerHTML = `
        <td>${id}</td>
        <td>${author}</td>
        <td>${title}</td>
        <td>${pages}</td>
    `;

    newRow.appendChild(tdDeleteBtn);
    tBody.appendChild(newRow);
    libraryTable.appendChild(tBody);
}

function showBooks() {
    const tBody = document.querySelector(".books");
    tBody.innerHTML = "";
    library.forEach(book => {
        displayBook(book.id, book.author, book.title, book.pages);     
    });

    const deleteBtn = document.querySelectorAll(".cancel-btn");

    deleteBtn.forEach(btn => {
            btn.addEventListener("click", (e) => {
            /* 
                e.target -> button
                e.target.parentElement -> td
                e.target.parentElement.parentElement -> tr
            */
            e.target.parentElement.parentElement.remove();
        })
    })
}