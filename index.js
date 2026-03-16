//Primeiro precisamos criar o app usando o express
const express = require("express")
const app  = express ()

//Permitir acreita JSON na requisição
app.use(express.json())

const filmes = [
    {
        id:1,
        description:"O físico J. Robert Oppenheimer trabalha com uma equipe de cientistas durante o Projeto Manhattan, levando ao desenvolvimento da bomba atômica.",
        title:"Oppenheimer",
        genre:"Drama",
        image:"https://br.web.img2.acsta.net/pictures/23/05/08/10/29/0695770.jpg",
        releaseYear:"2023"
    }
]

const series = [
    {
        id:1,
        description: "Jake Peralta é um detetive brilhante e, ao mesmo tempo, imaturo, que nunca precisou se preocupar em respeitar as regras. Tudo muda quando um capitão exigente assume o comando de seu esquadrão e Jake deve aprender a trabalhar em equipe.",
        title:"Brooklin Nine-Nine",
        genre:"Comédia",
        image:"https://upload.wikimedia.org/wikipedia/pt/7/71/Brooklyn_Nine-Nine-5.jpg",
        releaseYear:"2013"

    }
]
//FILMES
app.get("/filmes", (req, res) => {
    const genre = req.query.genre 
    
    if (!genre) {
        return res.json(filmes)
    }

    const genreFiltro = filmes.filter(a =>
        a.genre.toLowerCase().includes(genre.toLowerCase())
    )

    res.json(genreFiltro)
})

//filtragem por id
app.get("/filmes/:id", (req, res) =>{
    const id = parseInt(req.params.id)

    const filme = filmes.find(a => a.id == id)


    if (filme) {
        return res.json(filme)
    } else {
        res.status(404).json("Filme não encontrado")
    }
})


//Criar um novo filme
app.post("/filmes", function(req,res){


    //descricao
    const descricaoQueVeioDoCliente = req.body.description
    //titulo
    const tituloQueVeioDoCliente = req.body.title
    //genero
    const generoQueVeioDoCliente = req.body.genre
    //imagem
    const imagemQueVeioDoCliente = req.body.image
    //ano de lançamento
    const anoDeLancamentoQueVeioDoCliente = req.body.releaseYear

//verifica no console aq variaveis  
    // console.log("descrição:", descricaoQueVeioDoCliente)
    // console.log("titulo:", tituloQueVeioDoCliente)
    // console.log("genero:", generoQueVeioDoCliente)
    // console.log("imagem:", imagemQueVeioDoCliente)
    // console.log("ano de lançamento:", anoDeLancamentoQueVeioDoCliente)

    if( !descricaoQueVeioDoCliente || !tituloQueVeioDoCliente || !generoQueVeioDoCliente || !imagemQueVeioDoCliente || !anoDeLancamentoQueVeioDoCliente){
        return res.status(400).json({erro:"Titulo, descrição, genero, imagem e ano de lançamento são obrigatórios!"})
    }



    const novaFilme = {
        id:2,
        description: descricaoQueVeioDoCliente,
        title: tituloQueVeioDoCliente,
        genre: generoQueVeioDoCliente,
        image: imagemQueVeioDoCliente,
        releaseYear: anoDeLancamentoQueVeioDoCliente
    }
    filmes.push(novaFilme)
    res.status(201).send()
})


//SERIES
app.get("/series", (req, res) => {
    const genre = req.query.genre

    if (!genre) {
        return res.json(series)
    }

    const genreFiltro = series.filter(a =>
        a.genre.toLowerCase().includes(genre.toLowerCase())
    )

    res.json(genreFiltro)
})

//filtragem por id
app.get("/series/:id", (req, res) =>{
    const id = parseInt(req.params.id)

    const serie = series.find(a => a.id == id)

    if (serie) {
        return res.json(serie)
    } else {
        res.status(404).json("Série não encontrada")
    }
})

//Criar uma nova serie
app.post("/series", function(req,res){


    //descricao
    const descricaoQueVeioDoCliente = req.body.description
    //titulo
    const tituloQueVeioDoCliente = req.body.title
    //genero
    const generoQueVeioDoCliente = req.body.genre
    //imagem
    const imagemQueVeioDoCliente = req.body.image
    //ano de lançamento
    const anoDeLancamentoQueVeioDoCliente = req.body.releaseYear

    if( !descricaoQueVeioDoCliente || !tituloQueVeioDoCliente || !generoQueVeioDoCliente || !imagemQueVeioDoCliente || !anoDeLancamentoQueVeioDoCliente){
        return res.status(400).json({erro:"Titulo, descrição, genero, imagem e ano de lançamento são obrigatórios!"})
    }


    const novaSerie = {
        id: 2,
        description: descricaoQueVeioDoCliente,
        title: tituloQueVeioDoCliente,
        genre: generoQueVeioDoCliente,
        image: imagemQueVeioDoCliente,
        releaseYear: anoDeLancamentoQueVeioDoCliente
    }
    series.push(novaSerie)
    res.status(201).send()
})

//Segundo passo, colocar o servidor para rodar
app.listen(3000, () => {
    console.log("Servido rodando em http://localhost:3000")
})