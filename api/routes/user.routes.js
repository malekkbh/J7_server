const { Router } = require("express");
const { createUser } = require("../controllers/user.controller");

const USER_ROUTER = Router();

USER_ROUTER.post("/createUser", createUser);

module.exports = USER_ROUTER;
