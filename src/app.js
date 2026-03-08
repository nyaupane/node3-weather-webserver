const express = require("express");
const hbs = require("hbs");
const path = require("path");
const app = express();

// Define paths for Express config
const publicDirectoryPath = path.join(__dirname, "../public");
const viewsPath = path.join(__dirname, "../templates/views");
const partialsPath = path.join(__dirname, "../templates/partials");

// Setup handlebars engine and views location
app.set("view engine", "hbs");
app.set("views", viewsPath);
hbs.registerPartials(partialsPath);

// Setup static directory to serve
app.use(express.static(publicDirectoryPath));

app.get("", (req, res) => {
  res.render("index", { title: "Weather App", name: "Narayan" });
});

app.get("/about", (req, res) => {
  res.render("about", { title: "About Page", name: "Narayan" });
});

app.get("/help", (req, res) => {
  res.render("help", {
    helpText: "This is help text",
    title: "Help",
    name: "Narayani",
  });
});

app.get("/products", (req, res) => {
  if (!req.query.search) {
    return res.send({
      error: "You must provide search term",
    });
  }
  return res.send({
    products: [],
  });
});

app.get("/weather", (req, res) => {
  if (!req.query.address) {
    return res.send({
      error: "You must provide address",
    });
  }
  res.send({
    forecast: "It's raining",
    location: "Philadelphia",
    address: req.query.address,
  });
});

app.use("/help/", (req, res) => {
  res.render("helpArticleNotFound", { name: "Narayan Nyaupane" });
});

app.use((req, res) => {
  res.render("404", { name: "Narayan Nyaupane" });
});

app.listen(3000, () => {
  console.log("App is up and running.");
});
