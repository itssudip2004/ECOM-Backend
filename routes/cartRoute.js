const express=require("express");
const cartController=require("../controllers/cartController");
const authController = require("../controllers/authController");


const router=express.Router();

router.post("/",authController.protect,cartController.addToCart);
router.get("/getAllCarts",authController.protect,cartController.getAllCarts)

module.exports=router;