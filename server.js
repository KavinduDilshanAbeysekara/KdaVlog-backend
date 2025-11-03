const express = require('express');
const app = express();
const cors = require('cors');

const port =  3001;
const host = 'localhost';
const mongoose = require('mongoose');
const router = require('./router');

app.use(cors());
app.use(express.json());

//const uri = 'mongodb+srv://kavinduabe:kavindu2000@mernnew.j4xmchj.mongodb.net/?retryWrites=true&w=majority&appName=mernNew';
const uri = 'mongodb+srv://kavinduabe:kavindu2000@cluster0.zs7krqe.mongodb.net/?appName=Cluster0';


const connect = async () => {
    try {
        await mongoose.connect(uri);
        console.log('Connected to MongoDB');
    }
    catch(error) {
        console.log('Error connecting to MongoDB:', error);
    }
};
 
connect();

const server = app.listen(port,host, () => {
    console.log('Node server is listening to ' + server.address().port);
});

app.use('/api', router);