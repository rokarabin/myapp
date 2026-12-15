const { expressjwt } = require("express-jwt");

function authJwt() {
  const secret = process.env.secret;
  const api = process.env.API_URL;
  return expressjwt({
    secret,
    algorithms: ["HS256"],
    isRevoked: isRevoked,
  }).unless({
    path: [
      {
        url: `${api}/products(.*)/`,
        methods: ["GET", "OPTIONS"],
      },
      {
        url: `${api}/categories(.*)/`,
        methods: ["GET", "OPTIONS"],
      },
      "/api/v1/user/login",
      "/api/v1/user/register",
    ],
  });
}

async function isRevoked(req, token) {
  if (!token?.payload?.isAdmin) {
    return true;
  }
  return false;
}

module.exports = authJwt;
