const express = require('express');
const app = express();
const PORT = 8001;

// // Token rahasia (hardcode, bisa juga dari .env)
// const TOKEN = "mysecrettoken";

// // Middleware sederhana untuk cek Bearer Token
// function authBearer(req, res, next) {
//   const authHeader = req.headers['authorization'];
//   const token = authHeader && authHeader.split(' ')[1];

//   if (!token) {
//     return res.status(401).json({ error: 'Token tidak ditemukan' });
//   }

//   if (token !== TOKEN) {
//     return res.status(403).json({ error: 'Token salah atau tidak valid' });
//   }

//   next();
// }


// app.use(express.json());

// app.get("/", (req, res) => {
//     res.send("Hello World")
// });

// app.get('/api/about', (req, res) => {
//   res.json([
//     { id: 1, name: 'Andi', job: 'Senior Programmer' },
//     { id: 2, name: 'Budi', job: 'Technical Report' },
//     { id: 3, name: 'Cindy', job: 'Front-end Programmer' },
//     { id: 4, name: 'Deli', job: 'UI/UX Designer' },
//     { id: 5, name: 'Erlang', job: 'Marketing' }
//   ]);
// });

// app.get('/api/payments', authBearer, (req, res) => {
//   res.json([
//     { id: 101, user: 'Andi', amount: 150000, status: 'Success', method: 'Bank Transfer' },
//     { id: 102, user: 'Budi', amount: 250000, status: 'Pending', method: 'Credit Card' },
//     { id: 103, user: 'Cici', amount: 50000, status: 'Failed', method: 'E-wallet' }
//   ]);
// });

const articles = [
  {
    id: 1,
    title: "Belajar Express.js untuk Pemula",
    urlimage: "https://images.unsplash.com/photo-1592609931095-54a2168ae893",
    description:
      "Express.js adalah salah satu framework Node.js yang ringan dan fleksibel untuk membangun aplikasi web maupun API. Dengan sintaks yang sederhana dan mudah dipahami.",
    author: "Raden Walangsungsang",
  },
  {
    id: 2,
    title: "Membuat API dengan Node.js",
    urlimage: "https://media.istockphoto.com/id/1684876651/id/foto/pohon-maple-yang-semarak-selama-musim-gugur-dengan-kursi-kayu-dan-dedaunan-yang-berguguran.jpg?s=1024x1024&w=is&k=20&c=tl90KJ-L0cVBxU0YlsrHx-u8u976e6_7usZISPQQ7qY=",
    description:
      "Untuk membuat API sederhana dengan Node.js dan Express, langkah pertama adalah memastikan Node.js sudah terpasang di komputer.",
    author: "Empu Gandring",
  },
];


app.get("/", (req, res) => {
    res.send("Hello World")
});

app.get("/api/test/getarticle", (req, res) => {
    res.status(200).json({
      success: true,
      message: "Berhasil",
      statusCode: "200",
      data: articles,
    });
});

app.listen(PORT, () =>{
    console.log(`Server berjalan di http://localhost:${PORT}`);
});