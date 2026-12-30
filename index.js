import express from "express";

const app = express();
const port = 3000;

app.set("view engine", "ejs");

app.get("/", (req, res) => {

    const d = new Date();
    // const d = new Date("Jan 2, 2027 01:15:00");
    const day = d.getDay();
   
    let todayDate = "imibyizi";
    let message = " kora!";

if( day === 0 || day === 6){
    todayDate = "weekend";
    message = "Ryoshya!";
}

  res.render("./index.ejs", {
   umunsi: todayDate,
   ubutumwa: message,
  });
});

app.listen(port, () => {
  console.log(`Server running on port ${port}.`);
});