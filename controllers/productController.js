const catchAsync = require("../utils/catchAsync");
const Product = require("../models/productModel");
const factory = require("./handlerFactory");

exports.createProduct = catchAsync(async (req, res, next) => {
  const newProduct = await Product.create(req.body);
  res.status(201).json({
    status: "success",
    product: newProduct,
  });
});

exports.getAllProduct = factory.getAll(Product,"products");
exports.createOneProduct = factory.createOne(Product,"products");
exports.updateOneProduct = factory.updateOne(Product,"products");
