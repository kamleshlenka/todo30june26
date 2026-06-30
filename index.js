const express = require("express");
const cors = require("cors");
const { MongoClient, ObjectId } = require("mongodb");

const app = express();

app.use(express.json());
app.use(cors());

const url = "mongodb+srv://kamaleshlenka12_db_user:eDPGAXDIigmekbGv@cluster0.coidifd.mongodb.net/?appName=Cluster0";

// Save Task
app.post("/st", (req, res) => {

    const con = new MongoClient(url);

    con.connect()
    .then(() => {

        const db = con.db("todo30june26");
        const coll = db.collection("todos");

        const doc = { "task": req.body.task };

        coll.insertOne(doc)
        .then(response => {
            res.send(response);
            con.close();
        })
        .catch(error => {
            res.send(error);
            con.close();
        });

    });

});

// Get Tasks
app.get("/gt", (req, res) => {

    const con = new MongoClient(url);

    con.connect()
    .then(() => {

        const db = con.db("todo30june26");
        const coll = db.collection("todos");

        coll.find().toArray()
        .then(response => {
            res.send(response);
            con.close();
        })
        .catch(error => {
            res.send(error);
            con.close();
        });

    });

});

// Delete Task
app.delete("/dt", (req, res) => {

    const con = new MongoClient(url);

    con.connect()
    .then(() => {

        const db = con.db("todo30june26");
        const coll = db.collection("todos");

        const doc = { "_id": new ObjectId(req.body._id) };

        coll.deleteOne(doc)
        .then(response => {
            res.send(response);
            con.close();
        })
        .catch(error => {
            res.send(error);
            con.close();
        });

    });

});

app.listen(9000, () => {
    console.log("Server Ready @ 9000");
});