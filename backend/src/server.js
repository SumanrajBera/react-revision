import { app } from "./app.js";
import { connectToDB } from "./config/db.config.js";

const PORT = process.env.PORT || 3000

async function startServer() {
    try {
        await connectToDB()
        app.listen(PORT, () => {
            console.log("Server is running on PORT:", PORT)
        })
    } catch (err) {
        console.error("Error while starting the server", err)
        process.exit(1)
    }
}

startServer()