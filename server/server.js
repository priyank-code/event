import express from "express"
import env from "dotenv"
import cors from 'cors'
import morgan from 'morgan'
import Auth from './routes/auth.js'
import Event from './routes/events.js'
import {connectDB} from './config/db.js'
env.config();

connectDB();
const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.use('/api/auth', Auth);
app.use('/api/event', Event);

const PORT = process.env.PORT;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
