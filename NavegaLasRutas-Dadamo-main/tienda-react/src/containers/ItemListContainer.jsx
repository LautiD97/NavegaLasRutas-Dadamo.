import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import products from "../data/products";

const ItemListContainer = () => {
  const [items, setItems] = useState([]);
  const { categoryId } = useParams();

  useEffect(() => {
    const getProducts = new Promise((resolve) => {
      setTimeout(() => {
        if (categoryId) {
          resolve(products.filter(p => p.category === categoryId));
        } else {
          resolve(products);
        }
      }, 1000);
    });

    getProducts.then(res => setItems(res));
  }, [categoryId]);

  return (
    <div>
      <h2>Productos</h2>
      {items.map(item => (
        <p key={item.id}>
          {item.name} - ${item.price}
        </p>
      ))}
    </div>
  );
};

export default ItemListContainer;
