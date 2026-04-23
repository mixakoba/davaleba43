require('dotenv').config();
const connectDB = require('./config/db');
const User = require('./models/User');

connectDB();

const run = async () => {
    const user = await User.create({
        name: "Mikheil",
        age: 16,
        email: "mikheil@gmail.com"
    });

    console.log("Created:", user);

    const users = await User.find();
    console.log("All users:", users);

    await User.updateOne({ name: "Mikheil" }, { age: 17 });

    await User.deleteOne({ name: "Mikheil" });

    console.log("Done operations");
};

run();