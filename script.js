const inputField = document.getElementById("user-search");
const nextBtn = document.querySelector(".next");
const mainParagraph = document.querySelector(".para-desc");
const mySpan = document.querySelector(".my-span");
const icons = document.querySelectorAll(".icon");

const profileImg = document.querySelector(".image-profile");


async function getRandomUser() {
  const response = await fetch("https://randomuser.me/api/?results=10");
  const data = await response.json();
  const user = data.results[0];

  profileImg.src = user.picture.large;

  const details = {
    user: `${user.name.title} ${user.name.first} ${user.name.last}`,
    email: user.email,
    users: user.gender,
    phone: user.phone,
    flag: user.location.country,
  };

  const titles = {
    user: "My name is",
    email: "My email Address is",
    users: "I am a ",
    phone: "My phone number is",
    flag: "I am from",
  };
  icons.forEach((icon, index) => {
    if (index === 0) {
      icon.addEventListener("mouseover", () => {
        mainParagraph.textContent = titles.user;
        mySpan.textContent = details.user;
      });
    }
    if (index === 1) {
      icon.addEventListener("mouseover", () => {
        mainParagraph.textContent = titles.email;
        mySpan.textContent = details.email;
      });
    }
    if (index === 2) {
      icon.addEventListener("mouseover", () => {
        mainParagraph.textContent = titles.users;
        mySpan.textContent = details.users;
      });
    }
    if (index === 3) {
      icon.addEventListener("mouseover", () => {
        mainParagraph.textContent = titles.phone;
        mySpan.textContent = details.phone;
      });
    }
    if (index === 4) {
      icon.addEventListener("mouseover", () => {
        mainParagraph.textContent = titles.flag;
        mySpan.textContent = details.flag;
      });
    }
  });

  mainParagraph.textContent = titles.user;
  mySpan.textContent = details.user;
}
getRandomUser();

nextBtn.addEventListener("click", () => {
  getRandomUser();
});
