require("dotenv").config();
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
    secret: process.env.SECRET,
    resave: false,
    saveUninitialized: false
}));

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("DB Connected to atlas"))
.catch(err => console.log(err));

// Use routes
app.use("/", authRoutes);

app.get("/home", (req, res) => {
    if (!req.session.user) {
        return res.redirect("/login");
    }
    res.render("home", { user: req.session.user });
});

app.get("/", (req, res) => {
    if (req.session.user) {
        return res.redirect("/home");
    }
    res.redirect("/login");
});
app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});