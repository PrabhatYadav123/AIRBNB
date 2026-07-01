const Home=require('../modals/home')
exports.getHome=(req,res,next)=>{
    Home.getBodyResponse((bodyResponse)=>{
    res.render('store/home_list',{bodyResponse,pageTitle:'Home List'})
   });
}

exports.getIndex=(req,res,next)=>{
    Home.getBodyResponse((bodyResponse)=>{
    res.render('store/index',{bodyResponse,pageTitle:'airbnb Home'})
   });
}


exports.getBooking=(req,res,next)=>{
    res.render('store/bookings',{pageTitle:"Booking"})
}


exports.getFavouriteList=(req,res,next)=>{
    Home.getBodyResponse((bodyResponse)=>{
    res.render('store/favourite',{bodyResponse,pageTitle:'airbnb Favourite'})
   });
}



