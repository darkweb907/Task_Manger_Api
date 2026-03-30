const CustomError = require('../error/error');
const errorHandler = (err , req , res , next) => {
  if(err instanceof CustomError){
    res.status(err.statusCode).json({error: err.message});
  } else {
    res.status(500).json({success: false, error: "internal server error"});
  }
};

module.exports = errorHandler;