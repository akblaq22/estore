import react, { useEffect, useState } from 'react'
import axios from 'axios'

function ProductTwo() {
    const [product, setProducts] = useState([]);

    const baseurl = "https://fakestoreapi.com/products";

    const fetchProduct = async () =>{
        try {
            const response = await axios.get(baseurl);
            setProducts(response.data);
        } catch (error) {
            console.error("Error fetching product: ", error);
        }
    }
    useEffect(() => {
        fetchProduct();
    }, []);

    useEffect(() => {
        console.log(product);
    }, [product]);


    return  (
    <div>
        <h1>products</h1>
        <div className="grid grid-cols-12 gap-6">
        { 
             product.map((product) => (
                <div key={product.id} className="p-4 bg-white rounded shadow mt-2 col-span-4">
                    <h2 className="font-bold text-lg text-center items-center mb-5">{product.tittle}</h2>
                    <img src={product.image} alt={product.title} className="w-full h-52 bg-cover mt-2 mb-2 " />
                    <div className="flex text-black font-semibold bg-gray-300 py-4 w-52 text-center items-center rounded-lg">
                        <span className="font-bold items-center justify-center mx-auto ">price: ${product.price}</span>
                    </div>
                    <div>
                        {product.rating?(
                            <div>
                                {object.entries(product.rating).map(({key, value}) => (
                                    <span key={key} className=" text-gray-500">{key}{value}</span>
                                ))}
                            </div>
                        ):(
                            <div>No rating found</div>
                        )}
                    </div>

                
                    <p className="mt-2  text-purple-600 uppercase font-semibold text-center">{product.category}</p>
                    <p className="my-2">{product.description.slice(0, 135)}...</p>

                    <div className="flex gap-4 text-center item-center justify-between">
                        <button className=" bg-green-500  text-white py-2 px-4 rounded ">
                            Add to Cart
                        </button>


                        <button className=" bg-red-500  text-white py-2 px-4 rounded">
                            Remove
                        </button>


                    </div>
                </div>

             ))

        }
    </div>

    </div>

     )

 }
export default ProductTwo
             

