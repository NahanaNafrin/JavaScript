// Product Model Class
class Product {
    constructor( id,title,description,price,discountPercentage,rating,stock,brand, category,thumbnail, images )
     {
        this.id = id;
        this.title = title;
        this.description = description;
        this.price = price;
        this.discountPercentage = discountPercentage;
        this.rating = rating;
        this.stock = stock;
        this.brand = brand;
        this.category = category;
        this.thumbnail = thumbnail;
        this.images = images;
    }
    
}


// Product Repository Class
class ProductRepository {
    async getAllProducts() {
        try {

            const response = await fetch("https://dummyjson.com/products");
            const data = await response.json();
            let products = [];
            for (let i = 0; i < data.products.length; i++)
                {
                    let product = data.products[i];
                    let productObject = new Product(
                        product.id,
                        product.title,
                        product.description,
                        product.price,
                        product.discountPercentage,
                        product.rating,
                        product.stock,
                        product.brand,
                        product.category,
                        product.thumbnail,
                        product.images
                    );
                    products.push(productObject);
                }
            return products;
        } catch (error) 
        
        {
            console.log("Error loading products:", error);
            return [];
        }
    }
}

let repository = new ProductRepository();

async function showProducts() {

    let products = await repository.getAllProducts();

    console.log(products);
}

showProducts();



