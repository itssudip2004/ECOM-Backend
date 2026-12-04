const factory = require("./handlerFactory");

exports.createOrder=factory.createOne(Order,"order")
exports.deleteOrder=factory.deleteOne(Order,"order")
exports.getMyOrder=factory.getAll("Order",order)