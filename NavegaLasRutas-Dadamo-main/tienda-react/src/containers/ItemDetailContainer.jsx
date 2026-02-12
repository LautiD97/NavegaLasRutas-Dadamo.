import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import products from "../data/products.js";
import ItemCount from "./ItemCount";



const ItemDetailContainer = () => {
  const [item, setItem] = useState(null);
  const { itemId } = useParams();

  useEffect(() => {
    const getProduct = new Promise((resolve) => {
      setTimeout(() => {
        resolve(products.find(p => p.id === parseInt(itemId)));
      }, 1000);
    });

    getProduct.then(res => setItem(res));
  }, [itemId]);

return (
  <div>
    {item ? (
      <>
        <h2>{item.name}</h2>
        <p>Precio: ${item.price}</p>
        <p>{item.description}</p>
        <ItemCount />
      </>
    ) : (
      <p>Cargando producto...</p>
    )}
  </div>
);
};



export default ItemDetailContainer;
