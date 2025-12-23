let left = document.querySelector(".left");
let right = document.querySelector(".right");
let img = document.querySelector(".imgPlyaer");
let textP = document.querySelector(".text-center");
let h1 = document.querySelector(".h1");
let calss = document.querySelector(".classint");
let dots1 = document.querySelector(".dots .item1");
let dots2 = document.querySelector(".dots .item2");
let dots3 = document.querySelector(".dots .item3");
let dots4 = document.querySelector(".dots .item4");



let obj = 1;






if (obj == 1) {
  img.src = "./img/تنزيل.jpg";
  h1.innerHTML = `Crstiano Ronaldo`;
  calss.innerHTML = "CR7";
  textP.innerHTML = ` A timeless goal-scoring icon, a paragon of physical and mental perfection, the benchmark against which every striker in football history is measured.
 `;
  dots1.innerHTML = `<i class="fa-solid active fa-circle"></i>`;
}
right.addEventListener("click", () => {
  obj++;
  if (obj == 5) {
    obj = 1;
  }
  if (obj == 1) {
    img.src = "./img/تنزيل.jpg";
    h1.innerHTML = `Crstiano Ronaldo`;
    calss.innerHTML = "CR7";
    textP.innerHTML = ` A timeless goal-scoring icon, a paragon of physical and mental perfection, the benchmark against which every striker in football history is measured.
`;
    dots1.innerHTML = `<i class="fa-solid active fa-circle"></i>`;

    dots2.innerHTML = `<i class="fa-regular fa-circle"></i>`;
    dots3.innerHTML = `<i class="fa-regular fa-circle"></i>`;
    dots4.innerHTML = `<i class="fa-regular fa-circle"></i>`;
  }
  if (obj == 2) {
    img.src = "img/تنزيل (2).jpg";
    h1.innerHTML = `Messi`;
    calss.innerHTML = "La Pulga";
    textP.innerHTML=`The very definition of absolute footballing genius, an artist who transforms the impossible into reality, sometimes seemingly playing a completely different game.`
    dots2.innerHTML = `<i class="fa-solid active fa-circle"></i>`;

    dots1.innerHTML = `<i class="fa-regular fa-circle"></i>`;
    dots3.innerHTML = `<i class="fa-regular fa-circle"></i>`;
    dots4.innerHTML = `<i class="fa-regular fa-circle"></i>`;
  }
  if (obj == 3) {
    img.src = "img/تنزيل (6).jpg";
    h1.innerHTML = `Neymar Jr`;
    calss.innerHTML = "Nye";
    textP.innerHTML=`The face of modern, entertaining football, an exceptional blend of imagination, daring, and spectacle, a player capable of taking the breath away of millions.`
    dots3.innerHTML = `<i class="fa-solid active fa-circle"></i>`;

    dots1.innerHTML = `<i class="fa-regular fa-circle"></i>`;
    dots2.innerHTML = `<i class="fa-regular fa-circle"></i>`;
    dots4.innerHTML = `<i class="fa-regular fa-circle"></i>`;
  }
  if (obj == 4) {
    img.src = "./img/images (13).jpg";
    h1.innerHTML = `Courtois`;
    calss.innerHTML = "The wall";
    textP.innerHTML=`A legendary human wall, a goalkeeper who embodies the concept of the goalkeeper of the century, his mere presence is enough to change the outcome of major tournaments.`
    dots4.innerHTML = `<i class="fa-solid active fa-circle"></i>`;

    dots1.innerHTML = `<i class="fa-regular fa-circle"></i>`;
    dots2.innerHTML = `<i class="fa-regular fa-circle"></i>`;
    dots3.innerHTML = `<i class="fa-regular fa-circle"></i>`;
  }
  console.log(obj);
});

left.addEventListener("click", () => {
  obj--;

  if (obj == 0 || obj == -1) {
    obj = 4;
    console.log(obj);
  }
  if (obj == 1) {
    img.src = "./img/تنزيل.jpg";
    h1.innerHTML = `Crstiano Ronaldo`;
    calss.innerHTML = "CR7";
    textP.innerHTML = ` A timeless goal-scoring icon, a paragon of physical and mental perfection, the benchmark against which every striker in football history is measured.
`;
    dots1.innerHTML = `<i class="fa-solid active fa-circle"></i>`;

    dots2.innerHTML = `<i class="fa-regular fa-circle"></i>`;
    dots3.innerHTML = `<i class="fa-regular fa-circle"></i>`;
    dots4.innerHTML = `<i class="fa-regular fa-circle"></i>`;
  }
  if (obj == 2) {
    img.src = "img/تنزيل (2).jpg";
    h1.innerHTML = `Messi`;
    calss.innerHTML = "La Pulga";
    textP.innerHTML=`The very definition of absolute footballing genius, an artist who transforms the impossible into reality, sometimes seemingly playing a completely different game.`
    dots2.innerHTML = `<i class="fa-solid active fa-circle"></i>`;

    dots1.innerHTML = `<i class="fa-regular fa-circle"></i>`;
    dots3.innerHTML = `<i class="fa-regular fa-circle"></i>`;
    dots4.innerHTML = `<i class="fa-regular fa-circle"></i>`;
  }
  if (obj == 3) {
    img.src = "img/تنزيل (6).jpg";
    h1.innerHTML = `Neymar Jr`;
    calss.innerHTML = "Nye";
    textP.innerHTML=`The face of modern, entertaining football, an exceptional blend of imagination, daring, and spectacle, a player capable of taking the breath away of millions.`
    dots3.innerHTML = `<i class="fa-solid active fa-circle"></i>`;

    dots1.innerHTML = `<i class="fa-regular fa-circle"></i>`;
    dots2.innerHTML = `<i class="fa-regular fa-circle"></i>`;
    dots4.innerHTML = `<i class="fa-regular fa-circle"></i>`;
  }
  if (obj == 4) {
    img.src = "./img/images (13).jpg";
    h1.innerHTML = `Courtois`;
    calss.innerHTML = "The wall";
    textP.innerHTML=`A legendary human wall, a goalkeeper who embodies the concept of the goalkeeper of the century, his mere presence is enough to change the outcome of major tournaments.`
    dots4.innerHTML = `<i class="fa-solid active fa-circle"></i>`;

    dots1.innerHTML = `<i class="fa-regular fa-circle"></i>`;
    dots2.innerHTML = `<i class="fa-regular fa-circle"></i>`;
    dots3.innerHTML = `<i class="fa-regular fa-circle"></i>`;
  }
  console.log(obj);
});


dots2.addEventListener("click",()=>{
  obj = 2;
  
})
dots3.addEventListener("click",()=>{

  obj = 3;
})
dots4.addEventListener("click",()=>{

  obj = 4;
})










// ### Cristiano Ronaldo
// A timeless goal-scoring icon, a paragon of physical and mental perfection, the benchmark against which every striker in football history is measured.

// Nickname: CR7

// ### Lionel Messi
// The very definition of absolute footballing genius, an artist who transforms the impossible into reality, sometimes seemingly playing a completely different game.

// Nickname: The Legend, La Pulga

// ### Neymar Jr.

// The face of modern, entertaining football, an exceptional blend of imagination, daring, and spectacle, a player capable of taking the breath away of millions.

// Nickname: The Brazilian Magician, Ney

// ## Thibaut Courtois

// A legendary human wall, a goalkeeper who embodies the concept of the goalkeeper of the century, his mere presence is enough to change the outcome of major tournaments.

// Nickname: The Wall, Saint Thiba
