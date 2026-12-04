const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Product name is required"],
  },

  category:{
    type:String,
    required:[true, "Product information is required"]
  },
  price:{
    type:Number,
    required:[true, "Product price is required"],
    min:0
  },
  originalPrice:{
    type:Number,
    required:[true, "Product original price is required"],
    min:0
  },
  trending:{
    type:Boolean,
    default:false
  },
  offer:{
    type:Boolean,
    default:false
  },
  image:{
    type:'String',
    required:[true,"Image Url is required"]
  },
},
{timestamps:true}
);

productSchema.set("toJSON",{
  vituals:true,
  versionKey:false,
  tansform:(doc,ret)=>{
    ret.id=ret._id;
    delete ret._id;
  }
})
const Product = mongoose.model("Product", productSchema);

module.exports = Product;
