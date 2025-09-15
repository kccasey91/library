const myLibrary = [];
const display = document.querySelector('.display-books');

class Book{
    constructor(title, author, pages, isRead) {
        this.id = crypto.randomUUID();
        this.title = title;
        this.author = author;
        this.pages = pages;
        this.isRead = isRead;
    }
}

function addBookToLibrary(title, author, pages, isRead) {
    const newBook = new Book(title, author, pages, isRead);
    myLibrary.push(newBook);
}

function displayBooks(){
    display.innerHTML = '';
    myLibrary.forEach(book => {
        let bookDiv = document.createElement('div');
        bookDiv.classList.add('book-card');
        display.appendChild(bookDiv);

        let deleteBook = document.createElement('button');
        deleteBook.classList.add('delete-book');
        bookDiv.appendChild(deleteBook);

        let xIcon = document.createElement('i');
        xIcon.classList.add("fas", "fa-xmark");
        deleteBook.appendChild(xIcon);

        deleteBook.addEventListener('click', () => {
            removeBookFromLibrary(book.id);
        });

        let cardTitle = document.createElement('h3');
        cardTitle.innerText = `Title: ${book.title}`;

        let cardAuthor = document.createElement('p')
        cardAuthor.innerText = `Author: ${book.author}`;

        let cardPages = document.createElement('p')
        cardPages.innerText = `Pages: ${book.pages}`;

        let cardIsRead = document.createElement('p')
        const readToggle = document.createElement('button');
        readToggle.innerText = book.isRead ? 'Mark as Unread' : 'Mark as Read';
        readToggle.addEventListener('click', () => {
            book.isRead = !book.isRead;
            displayBooks(); // refresh display
        });
        cardIsRead.innerText = `Read: ${book.isRead ? "Yes" : "No"}`;;

        bookDiv.append(cardTitle, cardAuthor, cardPages, cardIsRead, readToggle);
    })
}

function openFormButton() {
    const addBookBtn = document.querySelector('.add-book-btn');
    const modal = document.querySelector('#modal');

    addBookBtn.addEventListener('click', () => {
        modal.classList.remove('hidden');
        if(!modal.classList.contains('modal')) {
            modal.classList.add('modal');
        }
    })
}
function closeFormButton() {
    const closeForm = document.querySelector('.close-form');
    const modal = document.querySelector('#modal');

    closeForm.addEventListener('click', () => {
        modal.classList.add('hidden');
        modal.classList.remove('modal')
    });
}

function submitForm() {
    const title = document.querySelector('#title');
    const author = document.querySelector('#author');
    const pages = document.querySelector('#pages');
    const read = document.querySelector('#read');
    const submitBtn = document.querySelector('.submit-book');
    const modal = document.querySelector('#modal');

    submitBtn.addEventListener('click', (e) => {

        e.preventDefault();
        if (author.value.trim() === "") {
    author.setCustomValidity("Ay foo, fill in the author field");
  } else {
    author.setCustomValidity("");
  }
        
        if(!author.checkValidity()) {
            author.reportValidity();
            return;
        }

        const isRead = read.checked;
        myLibrary.push(new Book(title.value, author.value, pages.value, isRead));

        display.innerHTML = '';

        displayBooks();

        modal.classList.add('hidden');
        modal.classList.remove('modal');

        title.value = '';
        author.value = '';
        pages.value = '';
        read.checked = false;
        
    })
}

function removeBookFromLibrary(bookId) {
    const index = myLibrary.findIndex(book => book.id === bookId);
    if (index !== -1) {
        myLibrary.splice(index, 1);
        displayBooks(); // Refresh UI
    }
}

document.addEventListener('DOMContentLoaded', () => {
  openFormButton();
  closeFormButton();
  
  submitForm();
  
});