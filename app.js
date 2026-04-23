require('dotenv').config();
const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const session = require('express-session');
const db = require('./config/database');

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());
app.use('/images', express.static(path.join(__dirname, 'public/images')));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(session({
  secret: process.env.SESSION_SECRET || 'mycare_secret',
  resave: false,
  saveUninitialized: false,
}));

app.use((req, res, next) => {
  res.locals.user = req.session.user;
  res.locals.message = req.session.message || null;
  delete req.session.message;
  next();
});

// Import routes
const locationsRouter = require('./routes/locations');
app.use('/', locationsRouter(db));

// Error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).render('loi', { message: 'Có lỗi xảy ra', error: err });
});

module.exports = app;
