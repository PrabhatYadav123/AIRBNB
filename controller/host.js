const Home=require('../modals/home')
exports.getAddHome=(req,res,next)=>{
    res.render('host/add_home',{pageTitle:"Add Home"})
}

exports.postAddedHome=(req,res,next)=>{
    const {homeNameData,location,price,rating,photo}=req.body
    const home=new Home(homeNameData,location,price,rating,photo);
    home.save();
     res.render('host/home_added',{pageTitle:"Added Home"})
}


exports.getHostHome=(req,res,next)=>{
    Home.getBodyResponse((bodyResponse)=>{
    res.render('host/host_home',{bodyResponse,pageTitle:'Host Home List'})
   });
}



