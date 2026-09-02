const { createApp } = require("./app");

const port = Number.parseInt(process.env.PORT, 10) || 3000;
const host = process.env.HOST || "0.0.0.0";

const app = createApp();

app.listen(port, host, () => {
  console.log(`Server listening on http://${host}:${port}`);
});
