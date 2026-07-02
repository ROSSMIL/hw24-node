import express, { Request, Response } from "express";

const app = express();
const PORT = 3333;

app.use(express.json());

app.get("/", (req: Request, res: Response) => {
  res.send("Привет! Это твой первый сервер на Express и TypeScript работает!");
});

app.post("/data", (req: Request, res: Response) => {
  const receivedData = req.body;

  res.json({
    message: "Данные успешно получены на сервере!",
    yourData: receivedData,
  });
});

app.listen(PORT, () => {
  console.log(`\n🚀 Сервер запущен на http://localhost:${PORT}`);
  console.log(
    `Open http://localhost:${PORT} in your browser to check GET route.`,
  );
});
