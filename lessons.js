const { MongoClient } = require('mongodb');

const uri = "mongodb+srv://innovationsnextcore_db_user:m3tYfUc8NtzxDJqC@cluster0.ym8row8.mongodb.net/";
const client = new MongoClient(uri);

const initialLessons = [
    {
        topic: "Mathematics",
        location: "Knowledge Park",
        price: 90,
        space: 5,
        icon: "fa-solid fa-calculator",
        image: "images/math.png",
        teacher: { firstName: "David", lastName: "Miller" }
    },
    {
        topic: "English",
        location: "Dubai Marina",
        price: 80,
        space: 4,
        icon: "fa-solid fa-book-open",
        image: "images/english.png",
        teacher: { firstName: "Sarah", lastName: "Jenkins" }
    },
    {
        topic: "Web Development",
        location: "Jumeirah",
        price: 95,
        space: 3,
        icon: "fa-solid fa-flask",
        image: "images/science.png",
        teacher: { firstName: "Dr Chinnu", lastName: "George" }
    },
    {
        topic: "Java Programming",
        location: "Al Barsha",
        price: 110,
        space: 2,
        icon: "fa-solid fa-music",
        image: "images/music.png",
        teacher: { firstName: "Santhosh", lastName: "Menon" }
    },
    {
        topic: "Artificial Intelligence",
        location: "Knowledge Park",
        price: 75,
        space: 4,
        icon: "fa-solid fa-palette",
        image: "images/art.png",
        teacher: { firstName: "Dr Maha", lastName: "Saadeh" }
    },
    {
        topic: "Robotics",
        location: "Downtown Dubai",
        price: 120,
        space: 3,
        icon: "fa-solid fa-robot",
        image: "images/robotics.png",
        teacher: { firstName: "Dr Judhi", lastName: "Prasetyo" }
    },
    {
        topic: "Swimming",
        location: "Dubai Marina",
        price: 85,
        space: 2,
        icon: "fa-solid fa-person-swimming",
        image: "images/swimming.png",
        teacher: { firstName: "Michael", lastName: "Brown" }
    },
    {
        topic: "Karate",
        location: "Deira",
        price: 70,
        space: 5,
        icon: "fa-solid fa-hand-back-fist",
        image: "images/karate.png",
        teacher: { firstName: "Devon", lastName: "Brooks" }
    },
    {
        topic: "Drama",
        location: "Carama",
        price: 65,
        space: 4,
        icon: "fa-solid fa-mask-theater",
        image: "images/drama.png",
        teacher: { firstName: "Emily", lastName: "Watson" }
    },
    {
        topic: "Chess",
        location: "Al Twar 1",
        price: 60,
        space: 3,
        icon: "fa-solid fa-chess",
        image: "images/chess.png",
        teacher: { firstName: "Robert", lastName: "Taylor" }
    },
    {
        topic: "Web Development",
        location: "Jumeirah",
        price: 95,
        space: 3,
        icon: "fa-solid fa-flask",
        image: "images/science.png",
        teacher: { firstName: "Dr Chinnu", lastName: "George" }
    },
    {
        topic: "Entrepreneurship",
        location: "Dubai Hills Estate",
        price: 115,
        space: 5,
        icon: "fa-solid fa-laptop-code",
        image: "images/coding.png",
        teacher: { firstName: "Fawaaz", lastName: "Shaikh" }
    },
    {
        topic: "Gymnastics",
        location: "Jumeirah Lake Towers (JLT)",
        price: 80,
        space: 2,
        icon: "fa-solid fa-medal",
        image: "images/gymnastics.png",
        teacher: { firstName: "Miguel", lastName: "Tope" }
    }
];

async function seedDatabase() {
    try {
        await client.connect();
        console.log('Connected to MongoDB');
        const db = client.db('afterschool');

        await db.collection('lesson').deleteMany({});
        const result = await db.collection('lesson').insertMany(initialLessons);
        console.log(`Inserted ${result.insertedCount} lessons into 'afterschool.lesson'`);

        const orderCount = await db.collection('order').countDocuments();
        if (orderCount === 0) {
            await db.createCollection('order');
            console.log("Created afterschool.order collection");
        }
    } catch (err) {
        console.log('Error seeding the database: ', err);
    } finally {
        await client.close();
    }
}

seedDatabase();