// import React, { useState } from "react";

// export default function TaskInput() {
//   const [task, setTask] = useState("");
//   const [tasks, setTasks] = useState([]);

//   const handleAddTask = (e) => {
//     e.preventDefault();
//     if (!task.trim()) return; // Empty task reject karo

//     if (tasks.includes(task.trim())) {
//       alert("This task already exists!");
//       return;
//     }

//     setTasks([...tasks, task.trim()]);
//     setTask("");
//   };

//   const handleDeleteTask = (taskToDelete) => {
//     setTasks(tasks.filter(t => t !== taskToDelete));
//   };

//   return (
//     <div style={{ maxWidth: 400, margin: "auto", padding: 20 }}>
//       <form onSubmit={handleAddTask}>
//         <input
//           type="text"
//           placeholder="Enter your tasks"
//           value={task}
//           onChange={(e) => setTask(e.target.value)}
//           style={{ padding: 8, width: "100%", marginBottom: 10 }}
//         />
//         <button type="submit" style={{ padding: "8px 16px" }}>Add Task</button>
//       </form>

//       <ul style={{ listStyle: "none", padding: 0 }}>
//         {tasks.map((t, index) => (
//           <li
//             key={index}
//             style={{
//               display: "flex",
//               justifyContent: "space-between",
//               alignItems: "center",
//               marginBottom: 8,
//               background: "#f0f0f0",
//               padding: 8,
//               borderRadius: 4,
//             }}
//           >
//             {t}
//             <button onClick={() => handleDeleteTask(t)} style={{ marginLeft: 10 }}>
//               Delete
//             </button>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }




// import axios from 'axios';
// import { useEffect, useState } from 'react';





















// import React, { useEffect, useState } from "react";
// import "./App.css";
// import axios from "axios";

// const App = () => {
//   const [products, setProducts] = useState([]);
//   const [cart, setCart] = useState([]); // 🛒 cart state

//   useEffect(() => {
//     const getAllProducts = async () => {
//       try {
//         const res = await axios.get("https://api.escuelajs.co/api/v1/products");
//         setProducts(res.data);
//       } catch (error) {
//         console.log(error);
//       }
//     };
//     getAllProducts();
//   }, []);

//   // 🛒 Add to cart handler
//   const addToCart = (product) => {
//     setCart((prevCart) => [...prevCart, product]);
//     alert(`${product.title} added to cart!`);
//   };

//   return (
//     <div>
//       <div className="container">
//         <h2 className="my-4">Pest Control Products</h2>
//         <div className="row">
//           {products.map((product) => (
//             <div className="product col-lg-3 col-sm-6 col-12 mb-4" key={product.id}>
//               <img src={product.images[0]} alt={product.title} className="img-fluid" />
//               <h3>{product.title}</h3>
//               <p>${product.price}</p>
//               <button onClick={() => addToCart(product)} className="btn btn-primary">
//                 Add to Cart
//               </button>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default App;



// import React, { useEffect, useState } from "react";
// import "./App.css";
// import axios from "axios";

// const App = () => {
//   const [products, setProducts] = useState([]);
//   const [filteredProducts, setFilteredProducts] = useState([]);
//   const [categories, setCategories] = useState([]);

//   useEffect(() => {
//     const getAllProducts = async () => {
//       try {
//         const res = await axios.get("https://fakestoreapi.com/products");
//         setProducts(res.data);
//         setFilteredProducts(res.data);

//         // unique categories nikalna
//         const uniqueCategories = [
//           "All",
//           ...new Set(res.data.map((product) => product.category)),
//         ];
//         setCategories(uniqueCategories);
//       } catch (error) {
//         console.log(error);
//       }
//     };
//     getAllProducts();
//   }, []);

//   // filter function
//   const filterByCategory = (category) => {
//     if (category === "All") {
//       setFilteredProducts(products);
//     } else {
//       setFilteredProducts(products.filter((p) => p.category === category));
//     }
//   };

//   return (
//     <div className="container">
//       <h2 className="my-4">All Products</h2>

//       {/* category buttons */}
//       <div className="mb-4">
//         {categories.map((cat, index) => (
//           <button
//             key={index}
//             className="btn btn-primary m-2"
//             onClick={() => filterByCategory(cat)}
//           >
//             {cat}
//           </button>
//         ))}
//       </div>

//       {/* products */}
//       <div className="row">
//         {filteredProducts.map((product) => (
//           <div
//             key={product.id}
//             className="product col-lg-3 col-sm-6 col-12 mb-4"
//           >
//             <img
//               src={product.image}
//               alt={product.title}
//               style={{ width: "100%", height: "200px", objectFit: "contain" }}
//             />
//             <h3>{product.title}</h3>
//             <h4>${product.price}</h4>
//             <p>{product.category}</p>

//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default App;






// import React, { useEffect, useState } from 'react'
// import axios from "axios"
// import "./App.css"

// const App = () => {
//   const [products, setProducts] = useState([]);
//   const [filteredProducts, setFilteredProducts] = useState([]);
//   const [category, setCategory] = useState("all");
//   const [search, setSearch] = useState("")
//   const [price, setPrice] = useState("all")

//   useEffect(()=>{
//     const getAllProducts = async () => {
     
//       try {
//         const response = await axios.get("https://fakestoreapi.com/products");
//         setProducts(response.data)

//         setFilteredProducts(response.data)
//       } catch (error) {
//         console.log(error);
//       }
//     }

//     getAllProducts()
//   },[])


//   // console.log(products);
//   console.log(filteredProducts);
  
  
//   useEffect(()=>{
//     let result = [...products]

//     if(category !== "all"){
//       result = result.filter(product => product.category === category)
//     }

//     if(search !== ""){
//       result = result.filter(product => product.title.toLowerCase().includes(search))
//     }

//     if(price === "1-50"){
//       result = result.filter(product => product.price >= 1 && product.price <= 50)
//     } else if(price === "50-100"){
//       result = result.filter(product => product.price >= 51 && product.price <= 100)
//     } else if(price === "100+"){
//       result = result.filter(product => product.price >= 101)
//     }
//     setFilteredProducts(result)
//   },[category, search,price])
  
//   return (
//     <div>
//       <div className="container">
//         <div className="filters mt-5 mb-5 d-flex justify-content-between">

        
//         <div className="btn-container ">
//           <button className='btn btn-primary me-3' onClick={() => setCategory("all")}>All</button>
//           <button className='btn btn-primary me-3' onClick={() => setCategory("men's clothing")}>Men's Clothing</button>
//           <button className='btn btn-primary me-3' onClick={() => setCategory("women's clothing")}>Women's clothing</button>
//           <button className='btn btn-primary me-3' onClick={() => setCategory("electronics")}>Electronics</button>
//           <button className='btn btn-primary me-3' onClick={() => setCategory("jewelery")}>Jewelery</button>
//         </div>

//       <div className="search-bar">
//         <form action="">
//           <input type="search" name="" id="" placeholder='Search here...' value={search} onChange={(e) => setSearch(e.target.value)}/>
//         </form>
//       </div>
//       </div>

//       <div className="btn-container ">
//           <button className='btn btn-primary me-3' onClick={() => setPrice("all")}>All</button>
//           <button className='btn btn-primary me-3' onClick={() => setPrice("1-50")}>$1-$50</button>
//           <button className='btn btn-primary me-3' onClick={() => setPrice("50-100")}>$50-$100</button>
//           <button className='btn btn-primary me-3' onClick={() => setPrice("100+")}>$100+</button>
          
//         </div>
//         <h1 className="text-center mt-4 mb-4">Products</h1>
//         <div className="row">
//           {
//             filteredProducts.map((product)=>(
//               <div className="col-lg-3 col-sm-6 col-12 product">
//                 <img src={product.image} alt="" />
//                 <p>${product.price}</p>
//                 <h4>{product.title}</h4>
//                 <p>{product.category}</p>
//               </div>
//             ))
//           }
//         </div>
//       </div>
//     </div>
//   )
// }

// export default App
              
// import React, { useEffect, useState } from 'react'
// import axios from "axios"
// import "./App.css"

// const App = () => {
//   const [products, setProducts] = useState([]);
//   const [filteredProducts, setFilteredProducts] = useState([]);
//   const [category, setCategory] = useState("all");
//   const [search, setSearch] = useState("");
//   const [price, setPrice] = useState("all");

//   useEffect(() => {
//     const getAllProducts = async () => {
//       try {
//         // Use the new API endpoint
//         const response = await axios.get("https://api.escuelajs.co/api/v1/products");
//         // response.data is an array with many products
//         setProducts(response.data);
//         setFilteredProducts(response.data);
//       } catch (error) {
//         console.log("Error fetching:", error);
//       }
//     }

//     getAllProducts();
//   }, []);

//   useEffect(() => {
//     let result = [...products];

//     if (category !== "all") {
//       result = result.filter(product => product.category && product.category.name === category);
//       // Note: in this API, category might be object like { id, name }
//     }

//     if (search !== "") {
//       result = result.filter(product => product.title.toLowerCase().includes(search.toLowerCase()));
//     }

//     if (price === "1-50") {
//       result = result.filter(product => product.price >= 1 && product.price <= 50);
//     } else if (price === "50-100") {
//       result = result.filter(product => product.price >= 51 && product.price <= 100);
//     } else if (price === "100+") {
//       result = result.filter(product => product.price >= 101);
//     }

//     setFilteredProducts(result);
//   }, [category, search, price, products]);

//   return (
//     <div>
//       <div className="container">
//         <div className="filters mt-5 mb-5 d-flex justify-content-between">
//           <div className="btn-container">
//             <button className='btn btn-primary me-3' onClick={() => setCategory("all")}>All</button>
//             <button className='btn btn-primary me-3' onClick={() => setCategory("electronics")}>Electronics</button>
//             <button className='btn btn-primary me-3' onClick={() => setCategory("clothes")}>Clothes</button>
//             <button className='btn btn-primary me-3' onClick={() => setCategory("shoes")}>Shoes</button>
//             {/* Aap apni categories ke hisaab se buttons add kar sakte hain */}
//           </div>

//           <div className="search-bar">
//             <input
//               type="search"
//               placeholder="Search here..."
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//             />
//           </div>
//         </div>

//         <div className="btn-container mb-4">
//           <button className='btn btn-primary me-3' onClick={() => setPrice("all")}>All</button>
//           <button className='btn btn-primary me-3' onClick={() => setPrice("1-50")}>$1‑50</button>
//           <button className='btn btn-primary me-3' onClick={() => setPrice("50-100")}>$50‑100</button>
//           <button className='btn btn-primary me-3' onClick={() => setPrice("100+")}>$100+</button>
//         </div>

//         <h1 className="text-center mt-4 mb-4">Products</h1>
//         <div className="row">
//           {
//             filteredProducts.map((product) => (
//               <div className="col-lg-3 col-sm-6 col-12 product" key={product.id}>
//                 <img
//                   src={product.images && product.images.length > 0 ? product.images[0] : product.image}
//                   alt={product.title}
//                   style={{ width: "100%", height: "200px", objectFit: "contain" }}
//                 />
//                 <p>${product.price}</p>
//                 <h4>{product.title}</h4>
//                 <p>{product.category && product.category.name}</p>
//               </div>
//             ))
//           }
//         </div>
//       </div>
//     </div>
//   );
// };

// export default App;



import React, { useEffect, useState } from 'react'
import axios from "axios"
import "./App.css"

const App = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [price, setPrice] = useState("all");

  useEffect(() => {
    const getAllProducts = async () => {
      try {
        const response = await axios.get("https://api.escuelajs.co/api/v1/products");
        setProducts(response.data);
        setFilteredProducts(response.data);

        // Unique categories including 'all'
        const uniqueCategories = ["all", ...new Set(response.data.map(prod => prod.category?.name).filter(Boolean))];
        setCategories(uniqueCategories);

      } catch (error) {
        console.log("Error fetching:", error);
      }
    }

    getAllProducts();
  }, []);

  useEffect(() => {
    let result = [...products];

    if (category !== "all") {
      result = result.filter(product => product.category && product.category.name === category);
    }

    if (search !== "") {
      result = result.filter(product => product.title.toLowerCase().includes(search.toLowerCase()));
    }

    if (price === "1-50") {
      result = result.filter(product => product.price >= 1 && product.price <= 50);
    } else if (price === "50-100") {
      result = result.filter(product => product.price >= 51 && product.price <= 100);
    }
    // price "all" ya koi aur value pe koi filter nahi

    setFilteredProducts(result);
  }, [category, search, price, products]);

  return (
    <div>
      <div className="container">
        <div className="filters mt-5 mb-5 d-flex justify-content-between flex-wrap">

          <div className="btn-container mb-3">
            {/* Dynamic category buttons */}
            {categories.map((cat, index) => (
              <button
                key={index}
                className={`btn me-3 mb-2 ${category === cat ? "btn-success" : "btn-primary"}`}
                onClick={() => setCategory(cat)}
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>

          <div className="search-bar mb-3">
            <input
              type="search"
              placeholder="Search here..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Price filter buttons - only 3 */}
        <div className="btn-container mb-4">
          <button className='btn btn-primary me-3' onClick={() => setPrice("all")}>All</button>
          <button className='btn btn-primary me-3' onClick={() => setPrice("1-50")}>$1‑50</button>
          <button className='btn btn-primary me-3' onClick={() => setPrice("50-100")}>$50‑100</button>
        </div>

        <h1 className="text-center mt-4 mb-4">Products</h1>
        <div className="row">
          {
            filteredProducts.length === 0 ? (
              <p className="text-center">No products found.</p>
            ) : (
              filteredProducts.map((product) => (
                <div className="col-lg-3 col-sm-6 col-12 product" key={product.id}>
                  <img
                    src={product.images && product.images.length > 0 ? product.images[0] : product.image}
                    alt={product.title}
                    style={{ width: "100%", height: "200px", objectFit: "contain" }}
                  />
                  <p>${product.price}</p>
                  <h4>{product.title}</h4>
                  <p>{product.category?.name}</p>
                </div>
              ))
            )
          }
        </div>
      </div>
    </div>
  );
};

export default App;

