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

// Display login page
router.get('/login', function(req, res) {
  res.render('login', {
    title: 'Juice App Login',
    user: req.user
  });
});

// Display the registration page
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

    const newAccount = new Account({
      username: req.body.username
    });

    // Hash the password
    await newAccount.setPassword(req.body.password);

    // Save the account
    await newAccount.save();

    console.log('Registration successful');
    res.redirect('/');

  } catch (err) {
    console.log('Registration error:', err);

    res.render('register', {
      title: 'Registration',
      message: 'Registration error'
    });
  }
});

module.exports = router;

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
