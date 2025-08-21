var express = require('express');
var router = express.Router();

/* GET users listing. */
router.get('/', function(req, res, next) {


  //res.send('respond with a resource');
  res.json({
    name: "sam",
    age: 30,
    college: "Islington college",
    tech: ["Javascript", "Node.js", "Express"],
  })
});

module.exports = router;
