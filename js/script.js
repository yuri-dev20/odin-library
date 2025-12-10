const wrapper = document.querySelector(".wrapper");
const dialogBook = document.querySelector("#add-book-dialog");
const showAddBook = document.querySelector("#add-btn");
const bookAuthor = document.querySelector("#book-author");
const bookTitle = document.querySelector("#book-title");
const bookPages = document.querySelector("#book-pages");
const addNewBook = document.querySelector("#add-new-book");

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

    console.table(newBook);

    library.push(newBook);

    console.log(library);
}