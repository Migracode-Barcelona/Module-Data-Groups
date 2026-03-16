const BOOK_COVER_IMAGE_WIDTH = 200;
// for the tests, do not modify this array of books
const books = [
  {
    title: "The Design of Everyday Things",
    author: "Don Norman",
    alreadyRead: false,
    bookCoverImage: "https://blackwells.co.uk/jacket/l/9780465050659.jpg",
  },
  {
    title: "The Most Human Human",
    author: "Brian Christian",
    alreadyRead: true,
    bookCoverImage:
      "https://images-na.ssl-images-amazon.com/images/I/41m1rQjm5tL._SX322_BO1,204,203,200_.jpg",
  },
  {
    title: "The Pragmatic Programmer",
    author: "Andrew Hunt",
    alreadyRead: true,
    bookCoverImage: "https://blackwells.co.uk/jacket/l/9780135957059.jpg",
  },
];

function setupPage() {
  createBookList();
}

function createBookList() {
  for (const book of books) {
    createBookElement(book);
  }
}

function createBookElement(book) {
  const list = document.getElementById("reading-list");
  const element = document.createElement("li");
  
  createBookElementTitle(book, element);  
  createBookElementImage(book, element);
  createBookElementBackground(book, element);
  
  list.appendChild(element);
}

function createBookElementTitle(data, element) {
  const title = document.createElement("p");
  
  title.innerText = `${data.title} by ${data.author}`;
  
  element.appendChild(title);
}

function createBookElementImage(data, element) {
  const image = document.createElement("img");

  image.src = data.bookCoverImage;
  image.alt = `${data.title} by ${data.author} cover`;
  image.width = BOOK_COVER_IMAGE_WIDTH;

  element.appendChild(image);
}

function createBookElementBackground(data, element) {
  if (data.alreadyRead) {
    element.style.backgroundColor = "green";
  } else {
    element.style.backgroundColor = "red";
  }
}

window.onLoad = setupPage();