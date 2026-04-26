const url = "https://jsonplaceholder.typicode.com/comments";
const list = document.querySelector(".user__list");
fetch(url)
    .then((response) => {
        let res = response.json()
        return res;
    }).then((data) => {
        data.forEach((item) => {
            let div = document.createElement("div");
            div.classList.add("user");
            div.innerHTML = `
                <h3>${item.name}</h3>
                <p>${item.email}</p>
                <p>${item.body}</p>
            `
            list.append(div);
        })
    })
    
 .catch((error) => {
        console.log(error);
    });