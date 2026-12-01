/*
Aseel Monther
In this program, we use two HTML files and multiple
middleware functions. We check whether the requested
route starts with /users and display the appropriate
HTML content accordingly.
Additionally, two middleware functions display
Hello1 and Hello2 for every incoming request.
*/
const express = require('express');
const app = express();
const port = process.env.PORT || 3000;
const fs = require('fs');

const content1 = fs.readFileSync('ht1.html', 'utf-8');
const content2 = fs.readFileSync('ht2.html', 'utf-8');

app.use((req, res, next) => {
    res.write('<h2>Hello1</h2>');
    next();
});

app.use((req, res, next) => {
    res.write('<h2>Hello2</h2>');
    next();
});

app.use('/users', (req, res) => {
    res.end(content1);
});

app.use((req, res) => {
    res.end(content2);
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});



