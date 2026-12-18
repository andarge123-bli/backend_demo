const express = require("express")
const mysql = require("mysql2/promise")
const dotenv = require("dotenv")
dotenv.config()

const app = express()


//* configer our database
const myDbConnection = mysql.createPool({
    port:process.env.PORT,
    host:process.env.DB_HOST,
    password:process.env.DB_PASSWORD,
    database:process.env.DB_NAME,
    user:process.env.DB_USER,
    allowPublicKeyRetrieval: true,
    waitForConnections: true,
    queueLimit:0,
})



async function server() {
    try {
        const connection = await myDbConnection.getConnection()
        console.log("database connected successfully");
        connection.release()

        app.listen(4000, () => {
            console.log("backend is listning to http://localhost:4000");
        })
    } catch (error) {
        console.log("error: ",error.message);
    }
}
server()