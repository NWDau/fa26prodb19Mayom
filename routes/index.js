
var express = require('express');
var passport = require('passport');
var router = express.Router();
var Account = require('../models/account');

// Home page
router.get('/', function(req, res) {
  res.render('index', {
    title: 'Juice App',
    user: req.user
  });
});

// Registration page
router.get('/register', function(req, res) {
  res.render('register', {
    title: 'Juice App Registration'
  });
});

// Register a new account
router.post('/register', async function(req, res) {
  try {
    const existingUser = await Account.findOne({
      username: req.body.username
    });

    if (existingUser) {
      return res.render('register', {
        title: 'Registration',
        message: 'Existing User'
      });
    }

    let newAccount = new Account({
      username: req.body.username
    });

    Account.register(newAccount, req.body.password, function(err, user) {
      if (err) {
        console.log("Registration error: " + err);

        return res.render('register', {
          title: 'Registration',
          message: 'Registration error'
        });
      }

      console.log('Registration successful');
      res.redirect('/');
    });

  } catch (err) {
    console.log(err);

    res.render('register', {
      title: 'Registration',
      message: 'Registration error'
    });
  }
});

// Login page
router.get('/login', function(req, res) {
  res.render('login', {
    title: 'Juice App Login',
    user: req.user
  });
});

// Process login
router.post('/login', passport.authenticate('local'), function(req, res) {
  res.redirect('/');
});

// Logout
router.get('/logout', function(req, res, next) {
  req.logout(function(err) {
    if (err) {
      return next(err);
    }

    res.redirect('/');
  });
});

// Ping endpoint
router.get('/ping', function(req, res) {
  res.status(200).send("pong!");
});

module.exports = router;
