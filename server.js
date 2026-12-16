const express = require('express');
const { MongoClient, ObjectId } = require('mongodb');
const path = require('path');
const fs = require('fs');

const app = express();

app.use(express.json());
app.set('port', 3000);

app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, HEAD, OPTIONS, POST, PUT');
    res.setHeader('Access-Control-Allow-Headers', 'Origin, Accept, X-Requested-With, Content-Type');

    if (req.method === 'OPTIONS') {
        return res.sendStatus(200);
    }

    next();
});

app.use((req, res, next) => {
    const now = new Date();
    console.log(`[${now.toISOString()} ${req.method} ${req.url} - IP: ${req.ip}]`);
    next();
})

app.use('/images', (req, res) => {
    const fileName = req.url.split('?')[0];
    const filePath = path.join(__dirname, 'images', fileName);

    fs.stat(filePath, (err, fileInfo) => {
        if (err) {
            return res.status(404).json({ error: 'Image not found!' });
        }

        if (fileInfo.isFile()) {
            res.sendFile(filePath);
        } else {
            res.status(404).json({ error: "Image file not found!" });
        }
    });
});

const uri = "mongodb+srv://innovationsnextcore_db_user:m3tYfUc8NtzxDJqC@cluster0.ym8row8.mongodb.net/";
const client = new MongoClient(uri);
let db;

async function startServer() {
    try {
        await client.connect();
        console.log('Connected successfully to MongoDB');
        db = client.db('afterschool');

        app.get('/', (req, res) => {
            res.send('After school API is running...');
        });

        app.get('/lessons', async (req, res, next) => {
            try {
                const lessons = await db.collection('lesson').find({}).toArray();
                res.json(lessons);
            } catch (err) {
                next(err);
            }
        });

        app.get('/search', async (req, res, next) => {
            try {
                const query = (req.query.q || '').trim().toLowerCase();
                const allLessons = await db.collection('lesson').find({}).toArray();

                if (!query) {
                    return res.json(allLessons);
                }

                const results = allLessons.filter((lesson) => {
                    const topicMatch = (lesson.topic || '').toLowerCase().includes(query);
                    const locationMatch = (lesson.location || '').toLowerCase().includes(query);
                    const priceMatch = String(lesson.price).includes(query);
                    const spaceMatch = String(lesson.space).includes(query);
                    return topicMatch || locationMatch || priceMatch || spaceMatch;
                });

                res.json(results);
            } catch (err) {
                next(err);
            }
        });

        app.post('/orders', async (req, res, next) => {
            try {
                const result = await db.collection('order').insertOne(req.body);
                res.status(201).json({
                    msg: 'success',
                    insertedId: result.insertedId
                });
            } catch (err) {
                next(err);
            }
        });

        app.put('/lessons/:id', async (req, res, next) => {
            try {
                const id = req.params.id;
                if (!ObjectId.isValid(id)) {
                    return res.status(400).json({ error: 'Invalid Lesson ID format' });
                }

                const updateData = { ...req.body };
                delete updateData._id;

                const result = await db.collection('lesson').updateOne(
                    { _id: new ObjectId(id) },
                    { $set: updateData },
                );

                res.json(result.matchedCount === 1 ? { msg: 'success' } : { msg: 'error' });
            } catch (err) {
                next(err);
            }
        });

        app.get('/enrolment/:lessonid', async (req, res, next) => {
            try {
                const lessonId = req.params.lessonid;
                const orders = await db.collection('order').find({}).toArray();
                let count = 0;

                orders.forEach((order) => {
                    if (Array.isArray(order.lessonIDs)) {
                        order.lessonIDs.forEach((id) => {
                            if (String(id) === String(lessonId)) {
                                count++;
                            }
                        });
                    }
                });

                res.json({
                    lessonId: lessonId,
                    enrolment: count
                });
            } catch (err) {
                next(err);
            }
        });

        app.use((err, req, res, next) => {
            console.error(err);
            res.status(500).json({ error: 'Server Error' });
        });

        const port = process.env.PORT || 3000;
        app.listen(port, () => {
            console.log(`Express.js server is running at localhost:${port}`);
        });
    } catch (err) {
        console.error("Error connecting to MongoDB: ", err);
    }
}

startServer();