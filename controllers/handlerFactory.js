const catchAsync = require("../utils/catchAsync");
const AppError = require("../utils/appError");

exports.deleteOne = (Model, key="data") =>
  catchAsync(async (req, res, next) => {
    const doc = await Model.findByIdAndDelete(req.params.id);
    if (!doc) {
      return next(new AppError("No Document with that id", 404));
    }

    res.status(204).json({
      status: "Success",
      key: null,
    });
  });

exports.updateOne = (Model, key="data") => {
  catchAsync(async (req, res, next) => {
    const doc = await Model.findByTdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!doc) {
      return next(new AppError("No Document found with that id ", 404));
    }

    res.status(204).json({
      status: "Success",
      key: { doc },
    });
  });
};

exports.createOne = (Model,key='data') =>
  catchAsync(async (req, res, next) => {
    const doc = await Model.create(req.body);
    res.status(204).json({
      status: 'success',
      key:  doc,
      
    });
  });

exports.getOne = (Model, key="data") =>
  catchAsync(async (req, res, next) => {
    let query =  Model.findById(req.params.id);
    if (popObtions) query = query.populate(popObtions);
    const doc = await query;

    if (!doc) {
      return next(new AppError("No document found with that ID", 404));
    }

    res.status(200).json({
      status: 'success',
      key: {
         doc,
      },
    });
  });

exports.getAll = (Model,key="data") =>
  catchAsync(async (req, res, next) => {
    const docs = await Model.find();

    res.status(200).json({
      status: "success",
      results: docs.length,
      [key]: docs
    });
  });


