console.log("js started");

var data;
var grid = document.querySelector("#grid-container");

// LOAD DATA (localStorage first, otherwise XHR)
if (localStorage.getItem("datalist")) {
  data = JSON.parse(localStorage.getItem("datalist"));
  console.log("Loaded from localStorage");

    makeCards();

} else {
  var xhttp = new XMLHttpRequest();

  xhttp.onreadystatechange = function () {
    if (this.readyState == 4 && this.status == 200) {
      data = JSON.parse(this.responseText);
      console.log("Loaded from gameData.json");

      localStorage.setItem("datalist", JSON.stringify(data));
      console.log("Saved starter data to localStorage");

      //if (grid) {
        makeCards();
      //}
    }
  };

xhttp.open("GET", "moviedata.json", true);
xhttp.send();

//if all in the same file, copy all of the code below underneath the script code from snippet A
var form = document.querySelector("form");
var titleInput = document.querySelector("#title");
var pubInput = document.querySelector("#publisher-input");
var dateInput = document.querySelector("#release-date-input");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  var newObj = {
    title: title.value,
    publisher: pubInput.value,
    release_date: dateInput.value
  };

  data.push(newObj);
  localStorage.setItem("datalist", JSON.stringify(data));
  console.log("Saved new item to localStorage");

  // Only render if grid exists on this page
  //if (document.querySelector(".grid-container")) {
    makeCards();
  //}

  form.reset();
})
}

function makeCards() {
    console.log ("making cards");
    grid.innerHTML = "";
  
    data.forEach(function (movie) {
      let card = document.createElement("div");
      card.classList.add("card");
  
      let textData =
        "<div class='movie-title'>" + movie.title + "</div>" +
        "<div>Publisher: " + movie.publisher + "</div>" +
        "<div>Release Date: " + movie.release_date + "</div>" + "<img class='movie-img' src='" + movie.img + "'>";
  
      card.innerHTML = textData;
      grid.appendChild(card);
    });
  
    console.log("cards refreshed");
  }