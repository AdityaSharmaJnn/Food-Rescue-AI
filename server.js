
const express = require('express');
const app = express();
//EJS
app.set('view engine','ejs');
const session = require('express-session');

app.use(session({
  secret: 'abhi1234', 
  resave: true,
  saveUninitialized: true
}));


 let bd = require('body-parser')
 let ed = bd.urlencoded({ extended: false });

app.use(express.static('public'));


const multer = require('multer');
const st = multer.diskStorage({
  destination: function (req, file, cb) {

    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    
    cb(null, file.originalname);
  }
});

const upload = multer({ storage: st });


 var my=require('mysql');
var con=my.createConnection(
    {
        host:'127.0.0.1',
        user:'root',
        password:'',
        database:'ecommerce'
    }
);

 con.connect(function(err){
    if(err)
        throw err;
    console.log("Connected To Mysql");
})

 app.get('/', (req,res) => {
    res.sendFile("index.html", { root: __dirname });         
})

 app.post('/contactProcess', ed, (req, res) => {
    // These lines extract the data submitted in the form fields.
    let a = req.body.fname;
    let b = req.body.lname;
    let c = req.body.email;
    let d = req.body.subject;
    let e = req.body.message;
    
        var q="insert into contact values('"+a+"','"+b+"','"+c+"','"+d+"','"+e+"')";
    
     con.query(q,function(err,result){
        if(err)
            throw err;
        res.send("Contacted");
    })
    
})

 app.post('/registerprocess', ed, (req, res) => {
    
    let a = req.body.fname;
    let b = req.body.lname;
    let c = req.body.email;
    let d = req.body.username;
    let e = req.body.password;
    let f = req.body.confirm_password;
    
     var q="insert into users values('"+a+"','"+b+"','"+c+"','"+d+"','"+e+"')";
    
     con.query(q,function(err,result){
        if(err)
            throw err;
        res.send("You are Successfully registerd");
    })
})

 app.get('/index', (req,res) => {
    res.sendFile("index.html", { root: __dirname });         
})
app.get('/contact', (req,res) => {
    res.sendFile("contact.html", { root: __dirname });         
})

app.get('/register', (req,res) => {
    res.sendFile("register.html", { root: __dirname });         
})
app.get('/login', (req,res) => {
    res.sendFile("login.html", { root: __dirname });         
})



app.post('/Inlogin',ed,(req,res)=>{
   var email=req.body.InEmail;
   var Password=req.body.InPassword;
 var check="select password from users where email='"+email+"'";
 
    con.query(check,function(err,result){
        if(err)
            throw err;
        var L=result.length;
        if(L>0)
        {
            if(Password==result[0].password)
                res.send("Valid User");
            else
                res.send("Invalid Password")
        }
        else
            res.send("Email is incorrect");
    })
});


app.listen(3000, () => {
    console.log('Server is running on port 3000');
});