import { useState } from 'react'
import Music from './component/music';
import ProductTwo from './component/products';



function App() {
  return (
    <div>
      <h1 className=' bg-green-500' >welcome to my store</h1>
      <FavoriteColor />
      <Music/>
      <ProductTwo/>
    </div>
  );
}

export default App

function FavoriteColor() {
  const [color, setColor] = useState("red");

return (
  <div className=' flex gao-5'>
    <h1 >my Favorite Color is(color)|</h1>
    <button
    type='button'
    onClick={() =>  red ("blue")}
    className=' text-white bg-blue-700 p-4 rounded-2x1'>blue</button>
    <button
    type='button'
    onClick={()  => blue("red")}
    className= 'text-white bg-red-700 p-4 rounded-2x1'>red</button>
    <button
    type="button"
    onClick={() => red("pink")} 
    className='text-white bg-pink-700 p-4 rounded-2x1'>pink</button>
    <button
    type='button'
    onClick={() => blue("green")}
    className='text-white bg-green-700 p-4 rounded-2x1'>green</button>
    </div>
);
}

