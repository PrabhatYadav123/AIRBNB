const fs=require('fs');
const path=require('path');
const rootDir=require('../utils/rootDir');
const { json } = require('stream/consumers');
let bodyResponse=[];


module.exports=class Home{
    constructor(homeNameData,location,price,rating,photo){
      this.homeNameData=homeNameData;
      this.location=location;
      this.price=price;
      this.rating=rating;
      this.photo=photo;
    }
    save(){
        Home.getBodyResponse(bodyResponse=>{
        bodyResponse.push(this)
        const HomeDataPath=path.join(rootDir,'data','home.json');
        fs.writeFile(HomeDataPath,JSON.stringify(bodyResponse),(err)=>{console.log("File Writing Concluded",err)})
        })
       
    }

    static getBodyResponse(callback){
         const HomeDataPath=path.join(rootDir,'data','home.json');
         fs.readFile(HomeDataPath,(err,data)=>{
            if(err){
              callback([])
            }
            
           callback(JSON.parse(data))
            
         })
         return bodyResponse;
    }
}