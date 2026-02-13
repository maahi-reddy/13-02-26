const express=require('express');
const app=express();
const ejs=require('ejs');
app.listen(2000,()=>{
    console.log("listening at 2000");
});

app.use(express.static(__dirname + '/public'))
app.set("view engine","ejs");


app.get('/',(req,res)=>{
    res.send("Express server");
    // res.sendFile("index.html");
    // res.sendFile(__dirname + '/about.html');
})
app.get('/about.html',(req,res)=>{
    res.sendFile(__dirname + '/about.html');
})

const users=[
    {id:1,name:'cvr',age:25},
    {id:2,name:'abc',age:35},
    {id:3,name:'xyz',age:45}
];
app.get('/api/users',(req,res)=>{
    res.json(users);
})
app.get('/api/users/:id',(req,res)=>{
    console.log(req.params);
    const user=users.find((user)=>{
        if(user.id===parseInt(req.params.id)){
            return res.json(user);
            // return user;
        }
        else{
            console.log("error");
        }
    })
})

app.get('/hafsa',(req,res)=>{
    res.render("index");
})

app.get('/harshu',(req,res)=>{
    res.render("about")
})

app.get('/index1',(req,res)=>{
    console.log(req.query);
    res.render('index1')
})
app.get('/about1',(req,res)=>{
    res.render('about1')
})