var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/userRoutes');
var professorsRouter = require('./routes/professors');
var adminRouter =require("./routes/adminRoutes");
var questionRouter = require("./routes/questionRoutes");
const mongoose = require('mongoose');
var cors = require("cors");

var app = express();
app.use(cors());

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/professors', professorsRouter);
app.use('/api/admin', adminRouter);
app.use("/api/questions", questionRouter);



// getting-started.js

main().catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb+srv://User:User@professor.o5iqd4y.mongodb.net/',

  {
    dbName: "newdb",

  }) .then((data) => {
      console.log("Database connected successfully", data.connection.name);
    });
  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}


module.exports = app;
