const zod = require("zod");

const postSchema = zod.object({
  title: zod.string(),
  description: zod.string()
});

// const completedSchema = zod.object({
//   title: zod.string(),
//   description: zod.string(),
//   completed: zod.boolean()
// });


const updateSchema = zod.object({
id: zod.string()

})
 

module.exports ={
  postSchema , updateSchema
}