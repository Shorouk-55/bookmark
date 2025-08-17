var nameInput =document.getElementById("inputName");
var nameInput =document.getElementById("urlInput");



var bookmarksList = [];
function addBookmark    () {
    var bookmark = {
        name: nameInput.value,
        url: nameInput.value,
    }

    if(bookmark.name == "" || bookmark.url == ""){
        alert("Enter Data");
    }

    bookmarksList.push(bookmark);

    console.log(bookmarksList);
}