const express = require("express");
const app = express();
app.use(express.json());
app.get("/", (req, res) => {
    res.send("Hello World");
});
app.post("/movies", (req, res) => {
    const movie = req.body;
    res.json(movie);
});
app.put("/movies/:id", (req, res) => {
    const id = req.params.id;
    const movie = req.body;
    res.json(movie);
});
app.delete("/movie/:id", (req, res) => {
    const id = req.params.id;
    res.json({ message: "Movie deleted", id: id });
});
app.listen(3000, () => {
    console.log('server is running on port 3000');
});