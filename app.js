import { PrismaClient } from '@prisma/client'

 console.log(PrismaClient);
const express = require('express');
const app = express();
const port = 3000;
app.use(express.json());


const prisma = new PrismaClient();

app.get('/users', async (req, res) => {
    const users = await prisma.user.findMany();
    res.status(200).json(users);
});


app.post('/login', (req, res) => {
  res.send('Login Called');
});

app.post('/register', (req, res) => {
  res.send('Register Called');
});

// app.get('/users', (req, res) => {
//   res.send('Get Users Called');
// });

app.get('/users/:id', (req, res) => {
  const id = req.params.id;
  res.send(`Get Users Called With ID ${id}`);
});

app.delete('/users/:id', (req, res) => {
  const id = req.params.id;
  res.send(`Delete User Called With ID ${id}`);
});


// app.post('/login',(req,res)=>{
//   const data = req.body;
//   console.log(data);
//   res.send({"message":"Recu."});
// });
app.get('/', (req, res) => {
  res.send('Hello Adjebadja Abdoul-Chakour!');
});



app.listen(port, () => {
  console.log(`Server started at http://localhost:${port}`);
});
