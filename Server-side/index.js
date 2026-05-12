require('dotenv').config();
const express = require('express');
const app = express();
const port = process.env.PORT || 5000;
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');


app.use(express.json());
const uri = process.env.MONGODB_URI;

const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});

async function run() {
    try {

        await client.connect();

        const db = client.db("backend-practice")

        const userCollection = db.collection('user-collections')
        /**
         * ! this is for read or show on UI as cards all data
         */
        app.get('/users', async (req, res) => {

            const users = await userCollection.find();
            const result = await users.toArray();
            res.json(result);
        });

        /**
         * ! this is for read or show data on UI single by single as a details
         */
        app.get('/users/:id', async (req, res) => {
            const id = req.params.id;
            const qurey = { _id: new ObjectId(id) };
            const result = await userCollection.findOne(qurey);
            console.log(result)
            res.send(result)
        })


        /**
         * ! this is for create or post a data or user
         */
        app.post('/users', async (req, res) => {
            const user = req.body;
            const result = userCollection.insertOne(user);

            res.send(result);
        })
        /**
         * ! this is for edit or modify or updata
         */
        app.patch('/users/:id', async (req, res) => {
            const id = req.params.id;
            const updateuser = req.body;
            const qurey = {
                _id: new ObjectId(id)
            }
            const updatedoc = {
                $set: updateuser
            }
            const result = await userCollection.updateOne(qurey, updatedoc);

            res.send(result);
        })

        /**
         * ! this is for dalete a data or user
         */
        app.delete('/users/:id', async (req, res) => {
            const id = req.params.id;
            const qurey = { _id: new ObjectId(id) };
            const result = await userCollection.deleteOne(qurey);
            // console.log(result)
            res.send(result);
        })

    } finally {

        // await client.close();
    }
}
run().catch(console.dir);

app.get('/', (req, res) => {
    res.send('Hello from Server')
})

app.listen(port, () => {
    console.log(`Server is Running on ${port}`)
})