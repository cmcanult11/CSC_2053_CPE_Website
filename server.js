//To be able to deploy on Netify
const jsonServer = require("json-server");

const server = jsonServer.create();
const router = jsonServer.router("db.json");

server.use(jsonServer.defaults());
server.use(router);

const port = process.env.PORT || 3001;
server.listen(port, "0.0.0.0", () => {
  console.log(`API running on port ${port}`);
});