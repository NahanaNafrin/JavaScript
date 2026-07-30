document.getElementById("header").innerHTML="<h1>Product List</h1>"
 async function getproducts(){
    let products= await fetch("https://fakestoreapi.com/products")
    let data= await products.json()
    productlist="";
    for(let i of data){
        let stars="";
        for(j=1;j<=5;j++){
            if(i.rating.rate>j){
                stars+=`<i class="bi bi-star-fill text-warning"></i>`
            }
            else if(i.rating.rate>j-0.5){
                stars+=`<i class="bi bi-star-half text-warning"></i>`
            }
            else{
                stars+=`<i class="bi bi-star text-warning"></i>`
            }
        }
        productlist=
        productlist+
        `<div id="productlist">
                    <div id="image">
                        <img src="${i.image}" alt="">
                    </div>
                    <div id="product-title">${i.title}</div>
                    <div id="rating" >
                        <div id="star">${stars}</div>
                        <div id="rate">${i.rating.rate}</div>
                        <div id="count">${i.rating.count}</div>
                    </div>
                    <div id="price">${i.price}</div>
                    <button class="btn btn-primary">Buy Now</button>
                </div>`
    }
    document.getElementById("product-card").innerHTML=productlist
}
getproducts()

