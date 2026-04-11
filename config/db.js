import mysql from "mysql2";

const db = mysql.createConnection({
  host: "database-1.cvskc48qixgd.eu-north-1.rds.amazonaws.com",
  user: "admin",
  password: "nMDHtphCOaVawWXcnXnU",
  database: "inventory_db",
  port: 3306,
  ssl: {
    rejectUnauthorized: false
  }
});

db.connect((err) => {
  if (err) {
    console.log("DB connection error:", err);
  } else {
    console.log("Connected to AWS RDS MySQL 🚀");
  }
});

export default db;