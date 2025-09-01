var nameInput = document.getElementById("name");
var urlInput = document.getElementById("url");
var addBtn = document.getElementById("addBtn");
var tableBody = document.getElementById("tableBody");

var bookmarks;
var mainIndex =0; 
if(localStorage.getItem("bookmarks") == null){
  bookmarks == [];
}else{
  bookmarks =JSON.parse( localStorage.getItem("bookmarks"));
  displayBook(bookmarks)

}

addBtn.onclick = function () {

  if(addBtn.innerHTML == "Update"){
    addBtn.innerHTML = "submit"

    var bookmark = {
    name: nameInput.value,
    url: urlInput.value,
  };

  bookmarks.splice(mainIndex,1,bookmark)

  }else{
    
  var bookmark = {
    name: nameInput.value,
    url: urlInput.value,
  };

  bookmarks.push(bookmark);

  }

  // console.log(bookmarks);

  localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
  displayBook(bookmarks)
  clearData()
};

function displayBook(anyAray) {
     marks= ``;

  for (var i = 0; i < anyAray.length; i++) {
    marks += `
    <tr>
      <td>${anyAray[i].name}</td>
      <td> <button class="btn btn-primary">Visit</button> </td>
      <td><button onclick="updateBook (${i})"  class="btn btn-info">Update</button></td>
      <td><button onclick="deleteBook(${i})"  class="btn btn-danger">Delete</button></td>
    </tr>

  
    `;
  }

  tableBody.innerHTML =marks
   
}

function deleteBook(index){
  bookmarks.splice(index,1);
 localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
  displayBook(bookmarks);  


}

function clearData(index){
  nameInput.value =``;
  urlInput.value= ``;

}

function updateBook(index){
  nameInput.value = bookmarks[index].name;
  urlInput.value = bookmarks[index].url;
  addBtn.innerHTML= "Update"
  mainIndex = index;

}

function search(term){
  var wantedBook=[];
  for(var i =0 ;i<bookmarks.length ;i++ ){
    if(bookmarks[i].name.toLowerCase().includes(term) ){
    wantedBook.push(bookmarks[i])
      
    }

  }
  displayBook(wantedBook)
  
}
