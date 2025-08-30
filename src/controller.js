import axios from 'axios';
import cache from './cacheservice.js';

const baseUrl = 'https://jsonplaceholder.typicode.com/';

const getPosts = async (req, res) => {
  try {
    const response = await axios.get(`${baseUrl}posts`);
    cache.set(req.originalUrl, response.data);
    return res.status(200).json({message: "Posts fetched successfully", data:response.data});
  } catch (error) {
    return res.status(500).json({message: "Error fetching posts", error: error.message});
  }

}

const getPostById = async (req, res) => {
  try {
    const id = req.params.id;
    const response = await axios.get(`${baseUrl}posts/${id}`);
    cache.set(req.originalUrl, response.data);
    return res.status(200).json({message: "Post fetched successfully", data:response.data});
  } catch (error) {
    return res.status(500).json({message: "Error fetching post by ID", error: error.message});
  }
}

export { getPosts, getPostById };