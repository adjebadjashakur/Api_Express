//import { PrismaClient } from "./generated/prisma/index.js"

const {PrismaClient} = require("./generated/prisma/index.js")

const express = require('express');
const app = express();
app.use(express.json());
const port = 3000;

const prisma = new PrismaClient()
// app.get('/users', async (req, res) => {
//     const users = await prisma.user.findMany();
//     res.status(200).json(users);
// });


app.post('/login', (req, res) => {
  res.send('Login Called');
});

// app.post('/register', (req, res) => {
//   res.send('Register Called');
// });

// app.get('/users', (req, res) => {
//   res.send('Get Users Called');
// });

// app.get('/users/:id', (req, res) => {
//   const id = req.params.id;
//   res.send(`Get Users Called With ID ${id}`);
// });

// app.delete('/users/:id', (req, res) => {
//   const id = req.params.id;
//   res.send(`Delete User Called With ID ${id}`);
// });


// app.post('/login',(req,res)=>{
//   const data = req.body;
//   console.log(data);
//   res.send({"message":"Recu."});
// });
// app.get('/', (req, res) => {
//   res.send('Hello Adjebadja Abdoul-Chakour!');
// });


// ---------------------------
// Exercices Api_Express
// ---------------------------

app.post('/register', async (req, res) => {
    const {name, contact, email, password} = req.body;
    const user = await prisma.user.create({
      data: {
        name: name,
        contact: contact,
        email: email,
        password: password,
      },
    });
    res.send("Register Called");
});

app.get("/users", async (req, res) => {
  const users = await prisma.user.findMany();
  res.status(200).json(users);
});

app.get("/users/:id", async (req, res) => {
    const id = req.params.id
    const user = await prisma.user.findUnique({
      where: {
        id: parseInt(id),
      },
    });
    res.status(200).json(user);
});


app.delete("/users/:id", async (req, res) => {
  const id = req.params.id;
  const user = await prisma.user.delete({
    where: {
      id : parseInt(id),
    }
  })
  res.status(200).send(`Delete user Called with ID ${id}`);
});

app.listen(port, () => {
  console.log(`Server started at http://localhost:${port}`);
});
