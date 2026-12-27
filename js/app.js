const loadBtn = document.querySelector("#load-btn");
const statusEl = document.querySelector("#status");
const userCount = document.querySelector("#user-count");
const usersEl = document.querySelector("#users");
const API_URL = "https://randomuser.me/api/?results=8";
const femaleBtn = document.querySelector("#filter-female");
const maleBtn = document.querySelector("#filter-male");
const allBtn = document.querySelector("#filter-all");
/*-----------------------------------------*/

let allUsers = [];
async function loadUsers(){
    statusEl.textContent = "درحال بارگذاری...";
    statusEl.hidden= false;
    statusEl.classList.remove("error");
    statusEl.classList.add("loading");
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('HTTP ' + response.status);
        const data = await response.json();
        statusEl.textContent = "";
        statusEl.hidden = true;
        allUsers = [];
        for (const raw of data.results) {
            const updateUser =  toUser(raw)
            allUsers.push(updateUser)
        }
        showUsers(allUsers);
        setActiveFilter(allBtn);
    } catch (error) {
        statusEl.classList.remove("loading");
        statusEl.classList.add("error");
        statusEl.hidden = false;
        allUsers = [];
        usersEl.textContent = "";
        userCount.textContent = 0;
        statusEl.textContent="اتصال برقرار نشد. اینترنت را بررسی کنید و دوباره امتحان کنید.";
    }
} 
/*-----------------------------------------*/
function toUser(raw){
    
    const formatsers ={
        name: raw.name.first + " " + raw.name.last ,
        country: raw.location.country ,
        age: raw.dob.age ,
        email: raw.email ,
        photo: raw.picture.large ,
        gender: raw.gender
    }
    return formatsers;
}
/*-----------------------------------------*/
function renderUser(user) {
    const card = document.createElement("article");
    card.classList.add("user-card");
    const image = document.createElement("img");
    image.src = user.photo;
    image.alt = user.name;
    const name = document.createElement("h2")
    name.textContent = user.name;
    const country = document.createElement("p");
    country.textContent = user.country;
    const age = document.createElement("span");
    age.textContent = user.age;
    const email = document.createElement("small");
    email.textContent = user.email;
    email.dir = "ltr"
    card.append(image,name,country,age,email)
    return card
}
/*-----------------------------------------*/

function showUsers(list) {
    userCount.textContent = list.length;
    usersEl.textContent = "";
        if (list.length === 0) {
            usersEl.textContent = "کاربری پیدا نشد"
            usersEl.style.textAlign = "center";
            return
        }
    for (const user of list) {
        const userCard = renderUser(user);
        usersEl.append(userCard)

    }
}

/*-----------------------------------------*/

femaleBtn.addEventListener("click", function () {
    const femaleUsers = []

    for (const person of allUsers) {
        if (person.gender ==="female") {
            femaleUsers.push(person)
        }
    }
    showUsers(femaleUsers)
    setActiveFilter(femaleBtn);
});
/*-------*/
maleBtn.addEventListener("click", function () {
    const maleUsers = []

    for (const person of allUsers) {
        if (person.gender ==="male") {
            maleUsers.push(person)
        }
    }
    showUsers(maleUsers)
    setActiveFilter(maleBtn);
});
/*-------*/
allBtn.addEventListener("click", function () {
    showUsers(allUsers)  
    setActiveFilter(allBtn);  
});
/*-----------------------------------------*/

function setActiveFilter(button) {
    allBtn.classList.remove("active");
    femaleBtn.classList.remove("active");
    maleBtn.classList.remove("active");

    button.classList.add("active");
}

loadBtn.addEventListener("click",loadUsers);
