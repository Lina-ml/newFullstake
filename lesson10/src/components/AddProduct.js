import { use, useState } from "react";


export default  function AddProduct(){

const [brand, setBrand] = useState("")
const [model, setModel] = useState("")
const [title, setTitle] = useState("")
const [description, setDescription] = useState("")
const [price, setPrice] = useState("")
const [quantity, setQuantity] = useState("")
const [storage, setStorage] = useState("")
const [color, setColor] = useState("")

const handleProduct = async()=>{
            if(!brand || !model || !title || !price || !description || !quantity || !storage || !color){
                alert("Заполните поля")
                return
            }
                

            const data = {
                brand,
                model,
                title,
                description,
                price,
                quantity,
                storage,
                color


            }
            try {
                 const response = await fetch("http://localhost:5000/api/product/addproduct", {
                    method: "POST",
                    headers: {
                        'Content-Type': "application/json"
                    },
                    body: JSON.stringify(data)
                })
                const result = await response.json()
                alert("товар успешно добавлен")
                if(!response.ok){
                    throw new Error("ошибка при добавление товара" + result.message)
                }
               
            } catch (error) {
                
            }

}        
        
              
       
    return(
        <>
        
        <h1>добавление товара</h1>
        <div>
            <input type="text"  value={brand}  onChange={(e)=> setBrand(e.target.value)}  placeholder="Бренд (Apple)"/>
            <input type="text"  value={model}  onChange={(e)=>setModel(e.target.value)}  placeholder="Модель "/>
            <input type="text"  value={title}  onChange={(e)=>setTitle(e.target.value)}  placeholder="Заголовок"/>
            <input type="text"  value={description}  onChange={(e)=>setDescription(e.target.value)}  placeholder="описание"/>
            <input type="number"  value={price}  onChange={(e)=>setPrice(e.target.value)}  placeholder="цена"/>
            <input type="number"   value={quantity}  onChange={(e)=>setQuantity(e.target.value)} placeholder="количество"/>
            <input type="text"  value={storage}  onChange={(e)=>setStorage(e.target.value)}  placeholder="память"/>
            <input type="text"   value={color}  onChange={(e)=>setColor(e.target.value)} placeholder="Цвет"/>
            <button onClick={()=> handleProduct()}>Добавить</button>
        </div>
        </>
    )

}














