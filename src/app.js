const express = require("express");
const app = express();
const { port } = require('./config/env');

const userRoutes = require('./routes/v1/users.routes');

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Hola mi server en Express");
});
app.use('/api/v1/users', userRoutes);

app.listen(port, () => {
    console.log(`Servidor corriendo en http://localhost:${port}`);
});