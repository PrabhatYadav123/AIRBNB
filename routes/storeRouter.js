const express=require('express');
const storeRouter=express.Router();
const { getHome,getBooking,getFavouriteList,getIndex} = require('../controller/store');

storeRouter.get("/",getHome)

storeRouter.get("/bookings",getBooking)

storeRouter.get("/favourite",getFavouriteList)
storeRouter.get("/index",getIndex)


module.exports=storeRouter;