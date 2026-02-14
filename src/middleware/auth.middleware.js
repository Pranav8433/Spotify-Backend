import jwt from "jsonwebtoken";


export function artistAuthMiddleware(req, res, next) {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({
      message: "Unauthorized. Please login again.",
    });
  }

  let decoded;

  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (err) {
    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }

  if (decoded.role !== "artist") {
    return res.status(403).json({
      message:
        "You don't have permission to upload music. Please create an artist account.",
    });
  }
  req.user=decoded;
  next()
}

export function userAuthMiddleware(req,res,next){
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({
      message: "Unauthorized. Please login again.",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if(decoded.role !== 'user'){
      return res.status(401).json({
        messgae:"You can not access the music"
      })
    }
     req.user=decoded
     next()
  } catch (error) {
    return res.status(401).json({
      messgae:"Invalid token",
      error:error
    })
  }
}