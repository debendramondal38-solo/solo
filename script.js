function search(){
        var data=document.getElementById("a").value
        fetch(`https://fakestoreapi.com/products/${data}`)
        .then(b=>b.json())
        .then(d=>{
            document.getElementById("c").innerHTML=`
            <img src="${d.image}" height="100px">
            <h1>${d.title}</h1><price height="5px">($${d.price})</price>

        `
    })
}
let Container = document.querySelector(".carousel-container");


//====================================== Fetching Products from FakeStore API

let cardContainer = document.querySelector(".card-container");
fetch("https://fakestoreapi.com/products")
  .then((res) => res.json())
  .then((data) => {
    console.log(data);
    let fullData = " ";

    // 🔹 FakeStore Products
    data.forEach((element) => {
      fullData += `
        <div class="product-list">
            <div class="productImg">
                <img src="${element.image}" alt="">
            </div>
            <div class="short-info">
                <h5>${element.category}</h5> 
                <span>&#9733 ${element.rating?.rate || "N/A"}</span>
            </div>
            <h3>${element.title}</h3>
            <div class="price-cart-container">
                <span class="price">$${element.price}</span>
               <button onclick="showDetails(${element.id})">Details</button>
            </div>
        </div>
        `;
    });


    cardContainer.innerHTML = fullData;
  });