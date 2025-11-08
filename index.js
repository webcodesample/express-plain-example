//import express
const express = require('express');

//initialise app/server
const app = new express();

//define port
const port = process.env.PORT || 8080;

//define route
app.get('/', (req, res) => {
    res.send('My Express Server : First Example1');
});

//start server
app.listen(port, () => {
    console.log(`My Express Server is running on port : ${port}`);
});