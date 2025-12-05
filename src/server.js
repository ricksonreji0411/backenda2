const express = require('express');
const mongoose = require('mongoose');
const app = express();

app.use(express.json());

// Connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/postsDB")
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));

// Routes import
const postRoutes = require('./routes/postRoutes');

// Use Routes
app.use("/", postRoutes);

// Server Listen
const port = 3001;
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
