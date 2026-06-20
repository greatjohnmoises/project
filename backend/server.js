const express = require('express');

const cors = require('cors');

const app = express();

const userRoutes = require('./routes/userRoutes');


app.use(cors());
app.use(express.json());

app.get('/',(req,res)=>{
    res.send("Backend Running");
});

app.use("/api/users", userRoutes);

app.listen(5000,()=>{
    console.log("Server is RUnning on port 5000");
});