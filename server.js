const express = require("express");
const app = express();

app.use(express.json());
app.use("/api", require("./routes/mlRoute"));

app.listen(3000, () => console.log("Server jalan di port 3000"));
