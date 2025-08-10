const express=require('express');
const urlRoutes = require('./routes/url');
const {connecttoMongoDB} = require('./connect');
const app = express();
const port = 3000;


connecttoMongoDB('mongodb://localhost:27017/urlShortner')
    .then(() => console.log('Connected to MongoDB'))
    .catch((error) => console.error('Error connecting to MongoDB:', error));

    app.use(express.json());
app.use(
    "/url",urlRoutes
);

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});