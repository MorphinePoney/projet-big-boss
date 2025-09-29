const ceoRouteur = require("express").Router()
const ceoController = require ("../controllers/ceoController")
const authGuard = require("../middleware/services/authGuard")

ceoRouteur.get("/register",ceoController.displayRegister)
ceoRouteur.post("/register",ceoController.postCeo)
ceoRouteur.get("/login",ceoController.displayLogin)
ceoRouteur.post("/login",ceoController.login)
ceoRouteur.get("/home",authGuard,ceoController.displayHome)
ceoRouteur.get("/logout",ceoController.logout)
ceoRouteur.get("/displayProfil/:id",authGuard,ceoController.displayProfil)
ceoRouteur.post("/modifyProfil",authGuard,ceoController.modifyProfil)




module.exports = ceoRouteur