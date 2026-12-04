const mongoose = require("mongoose");

const orderSchema=new mongoose.Schema({
user:{
    type:mongoose.Schema.Types.ObjectId,
    ref:'User',
    required:true
},
items:[
    {
        product:{
            type:mongoose.Schema.Types.ObjectId,
            ref:'Product',
            required:true
        },
        productName:{
            type:String,
            required:true,
        },
        price:{
          type:Number,
          required:true,

        },
        quantity:{
            type:Number,
            required:true,
            default:1,
            min:1
        }
    }
],
totalPrice:{
    type:Number,
    required:true,
},
shippingAddress:{
    type:Object,
    required:true,
},
paymentMethod:{
    type:String,
    required:true,

},
paymentStatus:{
    type:String,
    enum:["pending", "paid", "failed", "refunded"],
    required:true
},
orderStatus:{
    type:String,
    enum:["pending", "processing", "shipped", "delivered", "cancelled"],
    required:true
}

},
{timestamps:true}
)

const Order=mongoose.model("Order",orderSchema)

module.exports=Order;