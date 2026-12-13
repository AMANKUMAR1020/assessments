require("dotenv").config();
const express = require("express");
const session = require("express-session");
const productRoutes = require("./routes/productRoutes");
const userRoutes = require("./routes/userRoutes");
const transactionRoutes = require("./routes/transactionRoutes"); // Corrected the path to transactionRoutes
const { connectDB } = require("./config/dbConn");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path"); // Added missing import for path module

const app = express();

connectDB();

app.use(express.json());
app.use(cors());
app.use(
    session({
        secret: "secret-key",
        resave: false,
        saveUninitialized: false,
    }),
);

app.use("/api/user", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/transaction", transactionRoutes);

app.get("/", (req, res) => {
    res.json({ message: "API running..." });
});

app.all("*", (req, res) => {
    res.status(404);
    if (req.accepts("html")) {
        res.sendFile(path.join(__dirname, "views", "404.html"));
    } else if (req.accepts("json")) {
        res.json({ message: "404 Not Found" });
    } else {
        res.type("txt").send("404 Not Found");
    }
});

const PORT = process.env.PORT || 3000; // Moved the PORT definition up to ensure it's defined before using it

mongoose.connection.once("open", () => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});

// require("dotenv").config();
// const express = require("express");
// const session = require("express-session");
// const productRoutes = require("./routes/productRoutes");
// const userRoutes = require("./routes/userRoutes");
// const transactionRoutes = require("../routes/transactionRoutes");
// const { connectDB } = require("./config/dbConn");
// const mongoose = require("mongoose");
// const cors = require("cors");
// const { appendFile } = require("fs");

// const app = express();

// connectDB();

// app.use(express.json());
// app.use(cors());
// app.use(
//     session({
//         secret: "secret-key",
//         resave: false,
//         saveUninitialized: false,
//     }),
// );

// app.use("/api/user", userRoutes);
// app.use("/api/products", productRoutes);
// app.use("/api/transaction", transactionRoutes);

// app.get("/", (req, res) => {
//     res.json({ message: "API running..." });
// });

// app.all("*", (req, res) => {
//     res.status(404);
//     if (req.accepts("html")) {
//         res.sendFile(path.join(__dirname, "views", "404.html"));
//     } else if (req.accepts("json")) {
//         res.json({ message: "404 Not Found" });
//     } else {
//         res.type("txt").send("404 Not Found");
//     }
// });

// mongoose.connection.once("open", () => {
//     console.log("Connected to MongoDB");
//     app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
// });

// const PORT = process.env.PORT || 3000;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

// require('dotenv').config()
// const express = require('express')
// const app = express()
// const path = require('path')
// const { logger } = require('./middleware/logger')
// const errorHandler = require('./middleware/errorHandler')
// const cookieParser = require('cookie-parser')
// const cors = require('cors')
// const corsOptions = require('./config/corsOptions')
// const connectDB = require('./config/dbConn')
// const mongoose = require('mongoose')
// const {logEvents} = require('./middleware/logger')
// const PORT = process.env.PORT || 3500

// connectDB();

// app.use(logger)
// app.use(cors(corsOptions))
// app.use(express.json())
// app.use(cookieParser())
// app.use(express.static('public'))
// app.use('/', require('./routes/root'))
// //app.use('/register', require('./routes/register'))
// app.use('/auth', require('./routes/authRoutes'))
// app.use('/users', require('./routes/userRoutes'))
// app.use('/music', require('./routes/musicRoutes'))

// app.all('*', (req, res) => {
//     res.status(404)
//     if (req.accepts('html')) {
//         res.sendFile(path.join(__dirname, 'views', '404.html'))
//     } else if (req.accepts('json')) {
//         res.json({ message: '404 Not Found' })
//     } else {
//         res.type('txt').send('404 Not Found')
//     }
// })

// app.use(errorHandler)

// mongoose.connection.once('open', () => {
//     console.log('Connected to MongoDB')
//     app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
// })

// mongoose.connection.on('error', err => {
//     console.log(err)
//     logEvents(`${err.no}: ${err.code}\t${err.syscall}\t${err.hostname}`, 'mongoErrLog.log')
// })
