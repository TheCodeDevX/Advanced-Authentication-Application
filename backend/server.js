import express from 'express';
import 'dotenv/config'
import { connectDB } from './db/connectDB.js';
import cookieParser from 'cookie-parser';
import authRoutes from '../backend/routes/auth.routes.js'
import subRoutes from '../backend/routes/subscription.routes.js'
import notFound from './middlewares/notFound.middlewares.js'
import errorHandler from './middlewares/errorHandler.middlewares.js'
import cors from 'cors'
import path from 'path';
import 'dotenv/config'

const port = process.env.PORT || 5000;
const app = express();
app.use(cors({
    origin: "http://localhost:3000",
    credentials: true,
}))
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({extended:true}));
app.use("/api/auth",authRoutes);
app.use("/", subRoutes)
// production 
const __dirname = path.resolve()
if(process.env.NODE_ENV === "production") {

 app.use(express.static(path.join(__dirname, '/client/dist')))
 app.get(/^\/(?!api).*/, (req, res) => {
   res.sendFile(path.resolve(__dirname, 'client', 'dist', 'index.html')) 
})

}

app.use(notFound);
app.use(errorHandler);

app.listen(port, async() => {
    await connectDB();
    console.log(`server running on ${port}`)
});