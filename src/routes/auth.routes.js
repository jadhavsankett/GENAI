const { Router } = require('express')
const authController = require("../controllers/auth.controller")

const authRouter = Router()

/**
 * @routes POST /api/auth/register
 * @description a new user 
 * @access Public 
 */

authRouter.post("/register", authController.registerUserController)

/**
 * @routes POST /api/auth/login
 * @description login user with email and password 
 * @access Public
 */

authRouter.post("/login",authController.loginUserController)


/**
 * @routes GET /api/auth/logout
 * @description clear token from cookies and add token to blacklist
 * @access Public
 *  */

authRouter.get("/logout",authController.logoutUserController)


module.exports = authRouter