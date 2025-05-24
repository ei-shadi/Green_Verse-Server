const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const app = express();
const port = process.env.PORT || 3000;


// Middleware
app.use(cors());
app.use(express.json());


const uri = `mongodb+srv://${process.env.GV_DB_USER}:${process.env.GV_DB_PASS}@green-verse.dhaiw4g.mongodb.net/?retryWrites=true&w=majority&appName=Green-Verse`;


// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});
async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();

    // Store The Gardeners Tips
    app.post('/gardeners-tips', async (req, res) => {
      const gardeners = req.body;
      const result = await client.db('GardenersTipsDB').collection('gardeners-tips').insertOne(gardeners);
      res.send(result);
    })

    // Get The Gardeners Tips
    app.get('/gardeners-tips', async (req, res) => {
      const gardeners = await client.db('GardenersTipsDB').collection('gardeners-tips').find().toArray();
      res.send(gardeners);
    })

    // Liked Added In Db
    app.post('/gardeners-tips', async (req, res) => {
      const gardeners = req.body;
      const result = await client.db('GardenersTipsDB').collection('tips-liked').insertOne(gardeners);
      res.send(result);
    })

    // Update Gardeners Tips By Id
    app.put('/gardeners-tips/:id', async (req, res) => {
      const id = req.params.id;
      const gardeners = req.body;
      const filter = { _id: new ObjectId(id) };
      const options = { upsert: true };
      const updateDoc = { $set: gardeners };
      const result = await client.db('GardenersTipsDB').collection('gardeners-tips').updateOne(filter, updateDoc, options);
      res.send(result);
    })

    // Get The Gardeners Tips By Status Public
    app.get('/gardeners-tips/public', async (req, res) => {
      const gardeners = await client.db('GardenersTipsDB').collection('gardeners-tips').find({ availability: 'Public' }).toArray();
      res.send(gardeners);
    })

    // Get the Gardeners Tips By Id
    app.get('/gardeners-tips/:id', async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const usersCollection = client.db('GardenersTipsDB').collection('gardeners-tips');
      const result = await usersCollection.findOne(query);
      res.send(result);
    })

    // Get the Gardeners
    app.get('/gardeners', async (req, res) => {
      const gardeners = await client.db('GardenersDB').collection('gardeners').find().toArray();
      res.send(gardeners);
    })

    // Get the Active Gardener 
    app.get('/gardeners/featured-gardeners', async (req, res) => {
      const gardeners = await client.db('GardenersDB').collection('gardeners').find({ status: 'active gardener' }).toArray();
      res.send(gardeners);
    })

    // Get the Top Trending Tips
    app.get('/trending-tips', async (req, res) => {
      const trendingTips = await client.db('TrendingTipsDB').collection('trending-tips').find().toArray();
      res.send(trendingTips);
    })

    // Get Frequently Asked Questions
    app.get('/faq', async (req, res) => {
      const faq = await client.db('FaqDB').collection('faq').find().toArray();
      res.send(faq);
    })


    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {

  }
}
run().catch(console.dir)


app.get('/', (req, res) => {
  res.send('Green_Verse Server is getting Green')
})

app.listen(port, () => {
  console.log(`Server is running on port: ${port}`);
})
