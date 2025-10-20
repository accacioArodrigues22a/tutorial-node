import express from "express"

const app = express()
const port = 3333

//GET, POST, PUT, PATCH, DELETE
// CRUD => Create, Read, Update, Delete

app.get("/", (request, response) => {
     response.send("<h1>Você está no backend</h1>")
})

// 3000, 3001, 3333, 5555, 8888

app.listen(port, () => {
    console.log(`Servidor rodando a porta: ${port}!`)
})