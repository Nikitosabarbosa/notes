import app from "./app";

import "dotenv/config";

const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || "0.0.0.0";

app.listen(PORT as number, HOST, () => {
  console.log(`Сервер запущен на http://${HOST}:${PORT}`);
});
