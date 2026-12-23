const express=require('express');
const router=express.Router();
router.use(express.json());
router.use(express.urlencoded({extended:true}));
// ---------- In-memory "database" ----------
let posts = [
  {
    id: 1,
    title: "Backwaters of Kerala: A Houseboat Diary",
    content: "Drifting through Alleppey's canals at sunrise, with fresh appam and stew on board.",
    author: "Anita",
    destination: "Kerala, India",
    tags: ["backwaters", "houseboat", "india"],
  
  },
  {
    id: 2,
    title: "Three Days in Kyoto",
    content: "Temples, matcha and quiet streets in Gion. Here is how to plan a short trip.",
    author: "Ravi",
    destination: "Kyoto, Japan",
    tags: ["japan", "temples", "citytrip"],
    
  },
];


// ---------- Routes ----------

// GET all posts, with search via query parameters

//   GET /api/posts?tag=japan&author=ravi

router.get("/", (req, res) => {
  res.json(posts)
});

// GET one post
router.get("/:id", (req, res) => {
  const result = posts.find((item) => item.id == req.params.id);
  if (!result) return res.status(404).send("Post not found");
  res.json(result);
});

// POST create a post
router.post("/Adddata", (req, res) => {
  const newData = req.body;
  console.log(newData);
  posts.push(newData);
  res.send(posts);
});

// http://localhost:3004/api/Adddata

// PUT update a post
router.put("/Editdata/:id", (req, res) => {
  const ind = req.params.id;
  const updatedData = req.body;
  const index = posts.findIndex((item) => item.id == ind);
  if (index !== -1) {
    posts.splice(index, 1, updatedData);
    res.status(200).send(posts);
  } else {
    res.status(404).send("Data not found");
  }
});

// DELETE a post
router.delete("/Deletedata/:id", (req, res) => {
  const ind = req.params.id;
  const index = posts.findIndex((item) => item.id == ind);
  if (index !== -1) {
    posts.splice(index, 1);
    res.status(200).send(posts);
  } else {
    res.status(404).send("Data not found");
  }
});
// http://localhost:3004/api/Deletedata/2

module.exports=router;