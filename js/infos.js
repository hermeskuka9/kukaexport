let infosAll = [
    {
        title: "Title product/service 1",
        desc: "Description product/ service 1",
        image: "images/logo.png"
    },
      {
        title: "Title product/service 2",
        desc: "Description product/ service 2",
        image: "images/logo.png"
    },
]

let container = document.getElementById("info-container")
for(let i=0; i<infosAll.length; i++){
    let info = infosAll[i]
    container.innerHTML+=`
    <div class="col-12 col-md-6 col-log-3 mb-3">
<div class="card" style="width: 18rem;">
  <img src="${info.image}" class="card-img-top" alt="...">
  <div class="card-body">
    <h5 class="card-title">${info.title}</h5>
    <p class="card-text">${info.desc}</p>

  </div>
</div>
    </div>
    `
}
