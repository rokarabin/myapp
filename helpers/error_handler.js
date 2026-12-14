function errorHandler(err, req, res, next) {
  if (err.name === "UnauthorizedError") {
    return res.status(401).json({
      success: false,
      message: "The user is not authorized",
    });
  }

  console.error(err);

  return res.status(500).json({
    success: false,
    message: "Error in the server",
  });
}

module.exports = errorHandler;