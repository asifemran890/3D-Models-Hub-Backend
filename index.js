const express = require("express");
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
const app = express();
const port = 3000;
const cors = require("cors");

app.use(cors());
app.use(express.json());

const uri =
  "mongodb+srv://${process.env.DB_USERNAME}:${process.env.DB_PASSWORD}@cluster0.ian57aj.mongodb.net/?appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    await client.connect();

    const db = client.db("Model-bd");
    const modelCollection = db.collection("model");

    app.get("/model", async (req, res) => {
      const result = await modelCollection.find().toArray(); //promise
      res.send(result);
    });

    app.get("/model/:id", async (req, res) => {
      const { id } = req.params;
      //   console.log(id);
      const result = await modelCollection.findOne({ _id: new ObjectId(id) });
      res.send({
        success: true,
        result,
      });
    });

    //data add mongodb
    app.post("/model", async (req, res) => {
      const data = req.body;
      const result = await modelCollection.insertOne(data);
      res.send({
        success: true,
        result,
      });
    });

    await client.db("admin").command({ ping: 1 });
    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!"
    );
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);

app.get("/", (req, res) => {
  res.send("Hello World! My name is Asif Emran");
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
