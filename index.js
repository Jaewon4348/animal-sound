import express from "express";
import cors from "cors";
const app = express();
app.use(cors());
app.get("/:animal", (req, res) => {
  const animal = req.params.animal;
  switch (animal) {
    case "갱얼쥐":
      res.send("<h1>멍멍</h1>");
      break;
    case "고영희":
      res.send("<h1>야옹</h1>");
      break;
    case "삼겹살":
      res.send("<h1>꿀꿀</h1>");
      break;
    default:
      res.send("<h1>처리되지 않음</h1>");
  }
});
app.listen(12345, () => console.log("Server is listening on http://localhost:12345"));
// 개웃겨 ㅋㅋㅋㅋㅋㅋㅋㅋ