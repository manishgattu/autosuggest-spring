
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