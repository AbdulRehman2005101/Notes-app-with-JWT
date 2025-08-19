const express = require("express");
const app = express();
const jwt = require("jsonwebtoken");
const cors = require("cors");
const Port = 3000;

const users = [
  {
    username: "Ali",
    password: 123,
    notes: ["hi", "today I will walk"],
  },
];

const SecretKey = "abdcodes12345";

app.use(express.json());

app.use(cors({
  origin: "http://127.0.0.1:5500",
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

function authenticateuser(req, res, next) {
  const token = req.headers["token"];
  jwt.verify(token, SecretKey, (err, user) => {
    if (err) {
      return res.status(401).json({ message: "Invalid token" });
    }

    req.username = user.username;
    next();
  });
}

app.post("/signup", (req, res) => {
  const { username, password } = req.body;

  const userfind = users.find((u) => u.username === username);

  if (userfind) {
    return res.status(409).json({ message: "User already exists" });
  } else {
    users.push({
      username: username,
      password: password,
      notes: [],
    });
    res.status(201).json({ message: "user created" });
  }
});

app.post("/signin", (req, res) => {
  const { username, password } = req.body;

  const userfind = users.find(
    (u) => u.username === username && u.password === password
  );
  if (userfind) {
    const token = jwt.sign({ username }, SecretKey);
    res.json({ token: token });
  } else {
    res.status(401).json({ message: "Invalid credentials" });
  }
});

app.get("/notes", authenticateuser, (req, res) => {
  const username = req.username;
  const user = users.find((u) => u.username === username);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json({ notes: user.notes });
});

app.post('/addnotes',authenticateuser,(req,res)=>{
  const username=req.username;
  const notes=req.body.note;
  const user=users.find(u=>u.username===username);
  if (!user) return res.status(404).json({ message: "User not found" });

  user.notes.push({notes});

  res.status(201).json({message:"notes added"});
})

app.delete('/delete/:id',authenticateuser,(req,res)=>{
  const username=req.username;
  const id = parseInt(req.params.id);
  const user=users.find(u=>u.username===username);
  if (!user) return res.status(404).json({ message: "User not found" });
  user.notes.splice(id,1);

  res.status(204).send();
})

app.listen(Port, () => {
  console.log(`listening on port: ${Port}`);
});



