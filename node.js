const express = require("express");
const app = express();
const port = 5000;
const mysql = require("mysql");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const db = mysql.createConnection({
    host: "localhost",
    database: "Shelves",
    user: "root",
    password: ""
});

db.connect(err => {
    if (err) {
        console.error("Error Connection" + err.stack);
        return;
    }
    console.log("Connected succecfully");
});

app.get("/", (req, res) => {
    res.send(`
    <!DOCTYPE html>
    <html lang="ar" dir="rtl">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>نظام إدارة الأرفف - Shelves System</title>
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
        <style>
            body { background-color: #f8f9fa; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; }
            .hero-section { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 60px 0; border-radius: 0 0 50px 50px; }
            .card { border: none; transition: transform 0.3s; border-radius: 15px; }
            .card:hover { transform: translateY(-5px); box-shadow: 0 10px 20px rgba(0,0,0,0.1); }
            .api-badge { font-size: 0.8rem; }
        </style>
    </head>
    <body>
        <div class="hero-section text-center">
            <h1 class="display-4">Welcome in Shelves📚</h1>
            <p class="lead">Product and inventory control panel</p>
        </div>

        <div class="container mt-5">
            <div class="row text-center">
                <div class="col-md-4 mb-4">
                    <div class="card p-4 shadow-sm">
                        <h3> Show products</h3>
                        <p class="text-muted">Retrieve the list of all available products.</p>
                        <a href="/api/products" class="btn btn-primary">فتح الـ API</a>
                    </div>
                </div>
                <div class="col-md-4 mb-4">
                    <div class="card p-4 shadow-sm">
                        <h3>create and update</h3>
                        <p class="text-muted"> Send POST and PUT requests.</p>
                        <span class="badge bg-info text-dark">JSON Required</span>
                    </div>
                </div>
                <div class="col-md-4 mb-4">
                    <div class="card p-4 shadow-sm">
                        <h3>System status </h3>
                        <p class="text-success fw-bold"> Connected and running </p>
                        <small class="text-muted">Port: ${port}</small>
                    </div>
                </div>
            </div>
        </div>

        <footer class="text-center mt-5 py-4 text-muted">
            <p>Shelf Management Project - All Rights Reserved</p>
        </footer>
    </body>
    </html>
    `);
});

app.get("/api/products", (req, res) => {
    const sql = "SELECT * FROM products";
    db.query(sql, (err, data) => {
        if (err) return res.status(500).json(err);
        return res.json(data);
    });
});

app.get('/api/products/:id', (req, res) => {
    const id = req.params.id;
    const sql = "SELECT * FROM products WHERE id = ?";
    db.query(sql, [id], (err, data) => {
        if (err) return res.status(500).json(err);
        return res.json(data);
    });
});

app.post('/api/products', (req, res) => {
    const sql = "INSERT INTO products (title, brand, price, description) VALUES (?, ?, ?, ?)";
    const values = [req.body.title, req.body.brand, req.body.price, req.body.description];
    
    db.query(sql, values, (err, data) => {
        if (err) return res.status(500).json({ message: "faild to create the data", err });
        return res.json({ message: "the product created", data });
    });
});


app.put("/api/products/:id", (req, res) => {
    const id = req.params.id;
    const sql = "UPDATE products SET title = ?, brand = ?, price = ?, description = ? WHERE id = ?";
    const values = [req.body.title, req.body.brand, req.body.price, req.body.description, id];

    db.query(sql, values, (err, data) => {
        if (err) return res.status(500).json({ message: "faild updated", err });
        return res.json({ message: "the book data updated", data });
    });
});


app.delete('/api/products/:id', (req, res) => {
    const id = req.params.id;
    const sql = "DELETE FROM products WHERE id = ?";
    db.query(sql, [id], (err, data) => {
        if (err) return res.status(500).json({ message: "faild connection", err });
        return res.json({ message: "the book deleted succesfully", data });
    });
});

app.listen(port, () => {
    console.log(`The server is running on the link http://localhost:${port}`);
});


app.listen(port,()=>{
    console.log("server is running ...")
})