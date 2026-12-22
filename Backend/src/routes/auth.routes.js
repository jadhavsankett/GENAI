const { Router } = require('express')
const authController = require("../controllers/auth.controller")
const authMiddleware = require("../middlewares/auth.middleware")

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
 * @access public
 *  */

authRouter.get("/logout",authController.logoutUserController)

/**
 * @routes GET /api/auth/get-me
 * @description get the current logged in user 
 * @access private
 */

authRouter.get("/get-me",authMiddleware.authUser,authController.getMeController)

module.exports = authRouter