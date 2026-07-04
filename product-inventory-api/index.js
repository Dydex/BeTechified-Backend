const express = require('express')
require('dotenv').config()
const app = express()

const PORT = process.env.PORT

app.use(express.json())

let products = [
    {id:1, name:"Milk", price:45, stock:20},
    {id:2, name:"Eggs", price:60, stock:25},
    {id:3, name:"Bread", price:40, stock:30},
]

app.get('/products', (req, res) => {
    res.status(200).json(products)

})

app.get('/products/:id', (req, res) => {
    const product = products.find(item => item.id === parseInt(req.params.id))
    if (!product) return res.status(404).json({error: 'Product not found'})  
    res.status(200).json(product)
} )

app.post('/products', (req,res) =>{
    const {name, price, stock} = req.body
    if(!name || !price || !stock){
        return res.status(400).json({error: "All fields are required"})
    }
    const newProducts = {id: products.length + 1, ...req.body }
    products.push(newProducts)
    res.status(201).json(newProducts)
});

app.patch('/products/:id', (req, res) => {
    const product = products.find((item) => item.id === parseInt(req.params.id))
    if(!product) return res.status(404).json({ error: 'Product not found'})
    Object.assign(product, req.body)
    res.status(200).json(product)
} )

app.delete('/products/:id', (req, res) => {
    const initialLength = products.length
    products = products.filter((item) => item.id !== parseInt (req.params.id))
    
    if (products.length === initialLength )
        return res.status(404).json({error: 'Not found'})
    res.status(204).send()
} )


app.listen(PORT, () => {
    console.log(`Server on port ${PORT}`)
})