// import express
const express = require("express")

// import userController
const userController = require('./controllers/userController')
const bookController = require('./controllers/bookController')

// import middleware
const jwtMiddleware = require('./middleware/jwtMiddleware')
const jwtAdminMiddleware = require('./middleware/jwtAdminMiddleware')
const multerConfig = require("./middleware/multerMiddleware")

// instance
const route = new express.Router()

// path to register
route.post("/register",userController.registerController)

// path to login
route.post("/login",userController.loginController)

// path to google login
route.post("/google-login",userController.googleLoginController)

// path to add home book
route.get("/home-books",bookController.getHomeBooksController)



// .....................user.........................



// path to add book
route.post("/add-book",jwtMiddleware,multerConfig.array("uploadedImages",3),bookController.addBookController)

// path to add all book
route.get("/all-books",jwtMiddleware,bookController.getAllBooksController)

// path to view a book
route.get("/view-books/:id",bookController.getABooksController)

// path to update user profile
route.put("/user-profile-update",jwtMiddleware,multerConfig.single('profile'),userController.editUserProfileController)

// path to get all user added books
route.get("/user-added-books",jwtMiddleware,bookController.getAllUserBooksController)

// path to get all user brought book
route.get("/user-brought-books",jwtMiddleware,bookController.getAllUserBroughtBooksController)

// path to delete a user book
route.delete("/delete-user-books/:id",bookController.deleteABookController)

// path to make payment
route.put("/make-payment",jwtMiddleware,bookController.makePaymentController)

// ....................Admin.................




// path to add Admin all book
route.get("/admin-all-books",jwtAdminMiddleware,bookController.getAllBooksAdminController)

// path to approve a book
route.put("/approve-books",jwtAdminMiddleware,bookController.approveBookController)

// path to get all users 
route.get("/all-users",jwtAdminMiddleware,userController.getAllUserController)

// path to update admin profile
route.put("/admin-profile-update",jwtAdminMiddleware,multerConfig.single('profile'),userController.editAdminProfileController)

module.exports = route