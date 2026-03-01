const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const path = require("path");

const authRoutes = require("./routes/auth");

const app = express();
const port = 8080;

app.set("view engine","ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname,"public")));
app.use(express.urlencoded({ extended: true }));

app.use(session({
    secret: "mysupersecretkey",
    resave: false,
    saveUninitialized: false
}));

mongoose.connect('mongodb://127.0.0.1:27017/authvault')
.then(() => console.log("DB Connected"))
.catch(err => console.log(err));

// Use routes
app.use("/", authRoutes);

app.get("/home", (req, res) => {
    if (!req.session.user) {
        return res.redirect("/login");
    }
    res.render("home", { user: req.session.user });
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});