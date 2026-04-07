// I added the menu-bar class here from html to have it targeted 
let menumodal = document.querySelector(".menu-bar");

// the behavior of this function menubar is you can see that if you tap the burger icon in mobile devices view, the navigation bar for mobile devices will pop up
function menubar(){
  menumodal.classList.add("active-menu");
}

// and the behavior of this function menuclose is to close the navigation bar for mobile devices
function menuclose(){
  menumodal.classList.remove("active-menu");
}
