// let user = [
//     {
//         name: "fadil",
//         age: 16,
//         city: "balykchy",
//         id:1
//     },
//     {
//         name: "berdian",
//         age: 22,
//         city: "bishkek",
//         id:2
//     },
//     {
//           name: "aijan",
//         age: 16,
//         city: "toktogul",
//         id:3
//     },
// ]

// let result = document.querySelector(".result")

// result.innerHTML = user.map((carp) => {
//  return `<div>
//  <h1>${carp.name}</h1>
//  <h5>${carp.city}</h5>
//  </div>`
// }).join("")

// console.log(user);


// let box = document.querySelector(".box")

// function getTodos () {
//     fetch("https://jsonplaceholder.typicode.com/todos/").then((response)=>{
// return response.json()
//     }).then((tobo)=> {
//         console.log(tobo);

       
// box.innerHTML = tobo.map((item) => {
//  return `<div>
//  <h5>${item.title}</h5>
//  </div>`
// })


        
//     }) 

//     }
// getTodos()



// let fed = document.querySelector(".fed")

// function getTodos () {
//     fetch("https://jsonplaceholder.typicode.com/posts").then((response)=>{
// return response.json()
//     }).then((tobo)=> {
//         console.log(tobo);

       
// fed.innerHTML = tobo.map((item) => {
//  return `<div>
//  <h5>${item.title}</h5>
//  </div>`
// }).join("")


        
//     }) 

//     }
// getTodos()









let item = document.querySelector(".item")

function getTodos() {
    fetch("https://jsonplaceholder.typicode.com/users").then((response) => {
        return response.json()
    }).then((todo) => {
        console.log(todo);
        item.innerHTML = todo.map((box) => {
            return `<div class="alma">
            <h1>${box.name}</h1>
            <h2>${box.email}</h2>
            <h4>${box.address.city}</h4>
            </div>`
        }).join("")
        
    })
}

getTodos()