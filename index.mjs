import "dotenv/config";
import express from "express";
const planets = (await import("npm-solarsystem")).default;

const app = express();
app.set("view engine", "ejs");
app.use(express.static("public"));

const workingImages = {
  Mars: "https://commons.wikimedia.org/wiki/Special:FilePath/OSIRIS_Mars_true_color.jpg?width=800",
  Jupiter: "https://commons.wikimedia.org/wiki/Special:FilePath/Jupiter_and_its_shrunken_Great_Red_Spot.jpg?width=800",
  Uranus: "https://commons.wikimedia.org/wiki/Special:FilePath/Uranus2.jpg?width=800"
};

app.get("/", async (req, res) => {
  let apiKey = process.env.UNSPLASH_KEY;
  let url = `https://api.unsplash.com/photos/random/?client_id=${apiKey}&featured=true&query=galaxy`;

  let response = await fetch(url);
  let data = await response.json();
  let image = data.urls.regular;

  res.render("index", { title: "Home", image });
});

app.get("/planet", (req, res) => {
  let planetName = req.query.planetName;
  let planetInfo = planets[`get${planetName}`]();
  let image = workingImages[planetName] || planetInfo.image;

  res.render("planet", { title: planetName, planetInfo, image });
});

app.get("/nasa", async (req, res) => {
  let url = "https://science.nasa.gov/wp-json/wp/v2/apod-basic?per_page=1";

  let response = await fetch(url);
  let data = await response.json();
  let picture = data[0];

  res.render("nasa", { title: "NASA Picture of the Day", picture });
});

let port = process.env.PORT || 3002;

app.listen(port, () => {
  console.log("server started");
});
