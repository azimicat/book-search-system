import express, { Express, Request, Response } from "express";

const app: Express = express();
const port = process.env.PORT || 3000;

app.get("/", (req: Request, res: Response) => {
  res.send("Hello world");
});

app.get("/about", (req: Request, res: Response) => {
  res.send("about");
});

// app.post("/", (req: Request, res: Response) => {
//   res.send("POST request Hello");
// });

// app.all("/secret", (req, res, next) => {
//   console.log("Accessing the secret section ...");
//   next();
// });

app.listen(port, () => {
    console.log(`⚡️ Server is running on port ${port}`);
    console.log(`⚡️ http://localhost:${port}`);
});
