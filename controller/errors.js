exports.get404NotFound=(req,res,next)=>{
    res.status(404).render('404NotFound',{pageTitle:"404 Not Found"})
}