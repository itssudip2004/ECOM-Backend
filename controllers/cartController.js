const Cart = require('../models/cartModel');
const Products = require('../models/productModel');
const catchAsync = require("../utils/catchAsync");
const AppError = require("../utils/appError");
// exports.getCart=catchAsync(async (req, res, next) => {
// const  Cart = await Cart.findOne(req.params.id);
// if(!Cart){
//   return next(new AppError('No cart found with that ID', 404));
// }
//   res.status(200).json({
//     status: 'success',
//     data: {
//       cart
//     },
// });
//   });

exports.addToCart=catchAsync(async (req, res, next) => {

let cart = await Cart.findOne({ user: req.user.id });

//1)get productId and quantity from req.body
let productId=req.body.productId;
let quantity=req.body.quantity;

//2) if no cart then create one
if(!cart){
     cart=await Cart.create({
        user:req.user.id,
        items:[{
            product:productId,
            quantity:Number(quantity)
        }]
    }) 
    res.status(201).json({
        status:'success',
        data:{
            cart
        }
    })
}

//3)check wheather product already exists in cart or not
const existing=cart.items.find(item=> item.product.toString()===productId);
if(existing){
    existing.quantity+=Number(quantity);
}else{
    cart.items.push({
    product:productId,
    quantity:Number(quantity)
});
}

//4)save the cart
await cart.save()
res.status(200).json({
    status:'success',
    data:{ cart}
    });
});


exports.deleteCartItems=catchAsync(async(req,res,next)=>{
    let productId=req.body.productId;
    const cart=await Cart.findOne({user:req.user.id})
    if(!cart){
        return next(new AppError("No cart found for this user",404));
    }
    cart.items=cart.items.filter(
        items=>items.product.toString()!==productId
    )
    await cart.save();

    return res.status(204).send();
});

exports.reduceCartQuantity=catchAsync(async(req,res,next)=>{
let productId=req.body.productId;
let quantity=req.body.quantity;

let cart=await Cart.findOne({user:req.user.id});
if(!cart){
    return next(new AppError("there is not items in this cart",404))
}

const existing= cart.items.find(items=>items.product.toString()===productId);
if(!existing){ 
    return next(new AppError("this product is not in cart",404))
} 
if(existing.quantity<=Number(quantity)){
    cart.items=cart.items.filter(
        items=>items.product.toString()!==productId
    );
}else{
existing.quantity-=Number(quantity);
}
    await cart.save();

res.status(200).json({
    status:'success',
    data:{cart}
    
});
})

exports.getAllCarts=catchAsync(async(req,res,next)=>{
     console.log("REQ.USER:", req.user);
    console.log("REQ.USER.ID:", req.user?.id);
    console.log("getAllCarts controller reached");
console.log("Authenticated user:", req.user);

    let docs=await Cart.findOne({user:req.user.id}).populate("items.product");
    if(!docs){
        return next(new AppError("No Cart for this user ",404))
    }
    res.status(200).json({
        status:'Success',
        cart:docs
    })
})