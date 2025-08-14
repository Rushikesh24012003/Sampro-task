const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
const PORT = 8000;

mongoose.connect('mongodb://localhost:27017/mern')
.then(()=> {console.log("Database Connected")})
.catch(()=>{console.log("Error connecting database")})

app.use(cors({
    origin : "http://localhost:5173",
    methods : ["POST" , "GET"],
    Credential : true
}));

const mySchema = new mongoose.Schema({
    id : Number ,
    name : String , 
    email : String , 
    password : String
});

const myModel = mongoose.model('students',mySchema);

app.post('/addstudent' , async(req,res) => {
    const{id,name,email,password} = req.body;

    try {
        const newModel = new myModel({id,name,email,password});
        const saveModel = await newModel.save();
        res.status(200).json(saveModel);
        
    } catch (error) {
        res.status(400).json("error adding data");
    }
})

app.get('/getStudents' , async(req,res)=>{
    try {
        const data = await myModel.find();
        res.status(200).json(data);
    } catch (error) {
        res.status(400).json("error fetching data");
    }
})

app.delete('/deleteStudent/:id' , async(req,res)=>{
   try {
     const data = await myModel.deleteOne({id : req.params.id});

    if(data.deletedCount==0){
        res.status(404).json("data not deleted");
    }else{
          res.status(200).json(data);
    }

   } catch (error) {
    console.log(error);
   }
})

app.put('/updateStudent/:id' , async(req,res)=>{
    const{name, email, password} = req.body;

    try {
        const newModel = await myModel.updateOne({id:req.params.id}, {$set:{name, email, password}});
       if(newModel.updatedCount == 0){
         res.status(404).json("data not updated");
       }else{
        res.status(200).json(newModel);
       }
    } catch (error) {
        console.log(error);
    }
})

app.get('/getStudent/:id' , async(req,res) =>{
    try {
        const data = await myModel.findOne({id:req.params.id});
        res.status(200).json(data);
    } catch (error) {
        res.status(404).json("data not found");
    }

})


app.listen(PORT , ()=> console.log(`Port is running on  :  ${PORT}`));