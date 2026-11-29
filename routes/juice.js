var express = require('express');
var router = express.Router();
const juice_controller = require('../controllers/juice');

function ensureAuthenticated(req, res, next) {
  if (req.isAuthenticated()) {
    return next();
  }

  res.redirect('/login');
}

// Check if the user is authorized
const secured = (req, res, next) => {
    if (req.user) {
        return next();
    }

    res.redirect("/login");
};

// Display all juices 
router.get('/', juice_controller.juice_view_all_Page);

// Create page 
router.get('/create', juice_controller.juice_create_Page);

// Detail page 
router.get('/detail', juice_controller.juice_view_one_Page);

router.get('/update', secured, juice_controller.juice_update_Page);

// Delete page 
router.get('/delete', juice_controller.juice_delete_Page);

module.exports = router;
