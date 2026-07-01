const express=require('express');
const hostRouter=express.Router();

const utilsPath=require('../utils/rootDir');
const { getAddHome, postAddedHome,getHostHome} = require('../controller/host');


hostRouter.get("/home-app",getAddHome)

hostRouter.get("/host_home",getHostHome)


hostRouter.post("/home-app",postAddedHome)

module.exports=hostRouter;
