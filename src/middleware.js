import cache from "./cacheservice.js";

const cacheMiddleware = (req, res, next) => {
  try {
    const key = req.originalUrl;
    const cachedResponse = cache.get(key);
    if (cachedResponse) {
      return res
        .status(200)
        .json({ message: "Posts fetched successfully", data: cachedResponse });
    }
    return next();
  } catch (error) {
    return res.status(500).json({ message: "Error in cache middleware", error: error.message });
  }
};

export default cacheMiddleware;
