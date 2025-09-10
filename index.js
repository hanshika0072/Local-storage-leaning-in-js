const button = document.getElementById('clickButton');
const uname = document.getElementById('userInfo');
const username = document.getElementById('username');
const userUsername = document.getElementById('userUsername');   

button.addEventListener("click", () => {
    const value = uname.value;
    console.log(value);
    localStorage.setItem('name', value);
    location.reload();
});

window.addEventListener("load", () => {
    const value = localStorage.getItem("name");
    userUsername.innerText = value;
})