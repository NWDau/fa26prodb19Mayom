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