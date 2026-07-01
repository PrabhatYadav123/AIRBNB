const path=require('path')
const express=require("express");

const storeRouter=require('./routes/storeRouter')
const hostRouter=require('./routes/hostRouter')
const {get404NotFound}=require('./controller/errors')


const utilsPath=require('./utils/rootDir')

const app=express();
app.set('view engine','ejs');
app.set('views','views')
app.use(express.static(path.join(utilsPath,'public')))
app.use(express.urlencoded())
app.use(storeRouter)
app.use("/host",hostRouter)
app.use(get404NotFound)

const PORT=3001;
app.listen(PORT,()=>{
    console.log("Server Started on https://localhost:",PORT);
})