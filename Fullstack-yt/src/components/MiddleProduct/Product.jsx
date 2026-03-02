const MiddleProduct = () => {


  const Category = [
    {
      name: "Electronics",
      img: "https://img.freepik.com/free-photo/modern-stationary-collection-arrangement_23-2149309649.jpg?semt=ais_hybrid&w=740&q=80",
    },
    {
      name: "Fashion",
      img: "https://m.media-amazon.com/images/I/61-jBuhtgZL._SX3000_.jpg",
    },
    {
      name: "Home & Kitchen",
      img: "https://m.media-amazon.com/images/I/61CiqVTRBEL._SX3000_.jpg",
    },
  ];

  const Product = [
    {
      id: 1,
      name: "iPhone 15",
      price: "79,999",
      img: "https://m.media-amazon.com/images/I/71d7rfSl0wL._SL1500_.jpg",
      desc: "128GB | A16 Bionic | 48MP Camera",
    },
    {
      id: 2,
      name: "Noise Smartwatch",
      price: "2,999",
      img: "https://m.media-amazon.com/images/I/61TapeOXotL._SL1500_.jpg",
      desc: "AMOLED Display | 7 Days Battery",
    },
    {
      id: 3,
      name: "Nike Shoes",
      price: "4,499",
      img: "https://m.media-amazon.com/images/I/61utX8kBDlL._UL1500_.jpg",
      desc: "Lightweight | Running Shoes",
    },
    {
      id: 4,
      name: "Samsung Galaxy S23",
      price: "65,999",
      img: "https://cdn.pixabay.com/photo/2018/08/04/11/30/draw-3583548_1280.png",
      desc: "Snapdragon 8 | 8GB RAM | 128GB Storage",
    },
    {
      id: 5,
      name: "MacBook Air M2",
      price: "1,29,999",
      img: "https://m.media-amazon.com/images/I/71TPda7cwUL._SL1500_.jpg",
      desc: "M2 Chip | 8GB RAM | 256GB SSD",
    }, 
  ];

  return (
    <div className="home-page">

      <section className="categories">
          {Category.map((cat) => (
            <div key={cat.name} className="category-card">
              <img src={cat.img} alt={cat.name} />
              <h3>{cat.name}</h3>
            </div>
          ))}
      </section>

      <section className="products">
        <h2>Featured Products</h2>
        <div className="product-grid">

          {Product.map((prod) => (
            <div key={prod.id} className="product-card">
              <div className="img-wrap">
                <img src={prod.img} alt={prod.name} />
              </div>
              <h3>{prod.name}</h3>
              <p>{prod.desc}</p>
              <p className="price">₹{prod.price}</p>
            </div>
          ))}
        </div>
      </section>  

      
    </div>
  )
}   

export default MiddleProduct;