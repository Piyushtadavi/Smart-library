
function signup(){
  let u=document.getElementById("newUsername").value;
  let p=document.getElementById("newPassword").value;
  if(u&&p){localStorage.setItem(u,p); alert("Signup successful!"); window.location.href="login.html";}
  else{alert("Please fill all fields!");}
}
function login(){
  let u=document.getElementById("username").value;
  let p=document.getElementById("password").value;
  if(localStorage.getItem(u)===p){alert("Login successful!"); window.location.href="library.html";}
  else{alert("Invalid credentials!");}
}
let books=[
  {title:"Python for AI", category:"AI", image:"book1.jpg"},
  {title:"Machine Learning", category:"AI", image:"book2.jpg"},
  {title:"JavaScript Basics", category:"Programming", image:"book3.jpg"}
];
function searchBook(){
  let q=document.getElementById("search").value.toLowerCase();
  let res=books.filter(b=>b.title.toLowerCase().includes(q));
  alert("Search Results:\n"+res.map(b=>b.title).join("\n"));
}
function recommendAI(){
  let aiBooks=books.filter(b=>b.category==="AI");
  let bookList=document.getElementById("bookList");
  bookList.innerHTML="";
  aiBooks.forEach(book=>{
    let c=document.createElement("div"); c.className="card";
    c.innerHTML=`<img src="images/${book.image}" alt="${book.title}"><h4>${book.title}</h4><p>${book.category}</p>`;
    bookList.appendChild(c);
  });
}
window.onload=function(){
  if(document.getElementById("bookList")){
    let bookList=document.getElementById("bookList");
    books.forEach(book=>{let li=document.createElement("div"); li.className="card";
      li.innerHTML=`<img src="images/${book.image}" alt="${book.title}"><h4>${book.title}</h4><p>${book.category}</p>`;
      bookList.appendChild(li);
    });
  }
}
