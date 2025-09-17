import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "./Components/ProductSlice";
import { fetchComments } from './Components/CommentSlice';


const Home = () => {
    const dispatch = useDispatch()

     const { item, loading, error } = useSelector((state) => state.products);
    const { items, loadings, errors } = useSelector((state) => state.Comments);
    useEffect(()=>{
        dispatch(fetchProducts())
        dispatch(fetchComments())
    },[dispatch]);

    if (loading && loadings) return <p>Loading...</p>;
  if (error && errors) return <p>Error...</p>;

  return (
   <div>
      <h2>Products</h2>
      <ul>
        {item.map((p) => (
          <li key={p.id}>{p.title}</li>
        ))}
      </ul>

      <h2>Comments</h2>
      <ul>
        {items.map((c) => (
          <li key={c.id}>{c.body}</li>
        ))}
      </ul>
    </div>
  )
}

export default Home
