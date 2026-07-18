
var users =[
    {
        "name": "Rohit Sharma",
        "gender": "Male",
        image: "image.png"
},
{
   "name": "Virat Kohli",
    "gender": "Male",
    image: "vkei.png"
}
]
var id = 0;
function toggleUser(){
    id=(id+1)%2;
    var userimage = document.getElementById("user-image");
    userimage.src=users[id].image;

    var username = document.getElementById("user-name");
    username.textContent = users[id].name;
    
    var usergender = document.getElementById("user-gender");
    usergender.textContent = users[id].gender;
}  
function randomUser(){
    fetch('https://randomuser.me/api/')
    .then(function(response){
        return response.json();
    })
    .then(function(data){
    var user = data.results[0];
    var userimage = document.getElementById("user-image");
    userimage.src=user.picture.large;

    var username = document.getElementById("user-name");
    username.innerHTML = user.name.first + " " + user.name.last;
    
    var usergender = document.getElementById("user-gender");
    usergender.innerHTML = user.gender;
});
};