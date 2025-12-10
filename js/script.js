const wrapper = document.querySelector(".wrapper");
const dialogBook = document.querySelector("#add-book-dialog");
const showAddBook = document.querySelector("#add-btn");
const bookAuthor = document.querySelector("#book-author");
const bookTitle = document.querySelector("#book-title");
const bookPages = document.querySelector("#book-pages");
const addNewBook = document.querySelector("#add-new-book");

const libraryTable = document.querySelector("#library-display");

let library = [];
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
    this.status = false;
}

Book.prototype.changeStatus = function() {
    this.status = !this.status;
}

function addBookToLibrary() {
    const author = bookAuthor.value;
    const title = bookTitle.value;
    const pages = bookPages.value;
    const uuid = crypto.randomUUID();

    const newBook = new Book(id += 1, author, title, pages, uuid);

    library.push(newBook);
    showBooks();
}

function displayBook(id, author, title, pages, status) {
    const tBody = document.querySelector(".books");
    const newRow = document.createElement("tr");
    const newBookId = document.createElement("td");
    const newBookAuthor = document.createElement("td");
    const newBookTitle = document.createElement("td");
    const newBookPages = document.createElement("td");
    const bookStatus = document.createElement("td");

    newBookId.setAttribute("data-book-id", id);
    newBookId.textContent = id;
    newRow.appendChild(newBookId);

    newBookAuthor.textContent = author;
    newRow.appendChild(newBookAuthor);

    newBookTitle.textContent = title;
    newRow.appendChild(newBookTitle);

    newBookPages.textContent = pages;
    newRow.appendChild(newBookPages);

    bookStatus.classList.add("status", "not-finished");
    bookStatus.textContent = "Not Finished";
    newRow.appendChild(bookStatus);

    const tdStatusBtn = document.createElement("td");
    const statusBtn = document.createElement("button");
    statusBtn.textContent = "Change book status";
    statusBtn.classList.add("status-btn");
    tdStatusBtn.appendChild(statusBtn);
    newRow.appendChild(tdStatusBtn);

    const tdDeleteBtn = document.createElement("td");
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "X";
    deleteBtn.classList.add("cancel-btn");
    tdDeleteBtn.appendChild(deleteBtn);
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

    const deleteBtns = document.querySelectorAll(".cancel-btn");
    const statusBtns = document.querySelectorAll(".status-btn");

    deleteHandle(deleteBtns);
    statusHandle(statusBtns);
}

function deleteHandle(deleteBtns) {
    deleteBtns.forEach(btn => {
            btn.addEventListener("click", (e) => {
                /* 
                    e.target -> button
                    e.target.parentElement -> td
                    e.target.parentElement.parentElement -> tr
                */
                library = library.filter(book => book.id !== parseInt(e.target.parentElement.parentElement.firstElementChild.dataset.bookId));
                e.target.parentElement.parentElement.remove();
        })
    })
}

function statusHandle (statusBtns) {
    statusBtns.forEach(btn => {
        btn.addEventListener("click", (e) => {
                const statusElement = e.target.parentElement.parentElement;
                const statusCell = statusElement.querySelector(".status");

                let book = library.find(book => book.id === parseInt(statusElement.firstElementChild.dataset.bookId));
                book.changeStatus();
            
                statusCell.textContent = book.status ? "Finished" : "Not Finished";
                statusCell.classList.toggle("finished", book.status);
                statusCell.classList.toggle("not-finished", !book.status);
        });
    });
}