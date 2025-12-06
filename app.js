var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
require('dotenv').config()
const cors = require('cors')
const connectdb = require('./configurations/db')
const Userdataroute = require('./routes/Userdataroute')
const port = process.env.port || 9000
var app = express();



app.use(cors())
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/user',Userdataroute)
app.use('/uploads',express.static(path.join(__dirname,'uploads')))


// catch 404 and forward to error handler
app.use(function (req, res, next) {
  next(createError(404));
});

// error handler
app.use(function (err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});


const startServer = async () => {
  try {

    await connectdb()
    app.listen(port, () => {
      console.log(`app starts listen on the port${port}`)
    })

  }
  catch(e){
     console.log(e.message)
  }
  



}

startServer()

module.exports = app;
