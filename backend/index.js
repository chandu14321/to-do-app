const express = require('express');
const { postSchema ,updateSchema  } = require('./types/types');
const {Task}=require("./db-stuff/db.js")
const app = express();
const cors = require('cors');
app.use(cors());
const port = 3000 
app.use(express.json()) 
 


app.get("/tasks" ,async (req ,res)=>{

const tasks =await Task.find();
 res.json({tasks});

})



app.post("/add" ,async (req ,res)=>{

  const title = req.body.title;
  const description = req.body.description;
 const validate = postSchema.safeParse({title , description})
 
 
 if(!validate.success){
  res.status(411).json({
    msg: "invalid data"
  })

 }


 // db create 
 await Task.create({
  title:title,
  description:description,
  completed:false

 })


 res.status(200).json({
  msg: "success"  
 })
  
})

app.put("/completed", async (req, res) => {

    const updatePayload = req.body;
    const parsedPayload = updateSchema.safeParse(updatePayload);
    if (!parsedPayload.success) {
        return res.status(411).json({
            msg: "invalid data"
        });
    }

    await Task.updateOne(
        { _id: updatePayload.id },
        { completed: true }
    );
    await Task.deleteMany({ completed: true});

    res.status(200).json({
        msg: "Task marked as completed"
    });
});


//----------------------completed schemaaa ##my version-------------------
// app.put("/completed" , (req ,res)=>{

// const updatePayload = req.body;
// const parsedPayload = completedSchema.safeParse(updatePayload);
// if(!parsedPayload.success){

//   res.status(411).json({
//     msg: "invalid data"
//   })
// }

// })


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
});

















































































































