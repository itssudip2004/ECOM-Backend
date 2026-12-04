const mongoose = require("mongoose");
const dotenv = require("dotenv");
const dns = require("dns");

// Use Google DNS to avoid SRV lookup issues on Windows
dns.setServers(["8.8.8.8", "1.1.1.1"]);

dotenv.config({ path: "./config.env" });
const app = require("./app");

const DB = process.env.DATABASE.replace(
  "<db_password>",
  process.env.DB_PASSWORD,
);

mongoose
  .connect(DB)
  .then(() => console.log("Database connected sucessfully"))
  .catch((err) => console.log("DB connection failed", err));

const port = process.env.PORT || 4000;
const server = app.listen(port, "127.0.0.1", () => {
  console.log(`App running on port ${port}...`);
  console.log(`Environment :${process.env.NODE_ENV}`);
});
