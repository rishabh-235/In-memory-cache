import express from 'express';
import cors from 'cors';
const app = express();

app.use(cors());
app.use(express.json());

import router from './router.js';
app.use("/api/v1", router);

export default app;