try {
    const express = require('express');
    const mongoose = require('mongoose');

    const app = express();
    app.use(express.json());

    // Replace with your DB name
    const mongoURI = 'mongodb://127.0.0.1:27017/testdb';

    // Connect to MongoDB
    mongoose.connect(mongoURI, { useNewUrlParser: true, useUnifiedTopology: true })
        .then(() => console.log('MongoDB connected'))
        .catch(err => console.error('MongoDB connection error:', err));

    // Define a simple schema
    const ItemSchema = new mongoose.Schema({
        name: String,
        quantity: Number
    });

    const Item = mongoose.model('Item', ItemSchema);


    // Routes
    app.get('/', (req, res) => res.send('Hello World!'));

    // Create a new item
    app.post('/items', async (req, res) => {
        const item = new Item(req.body);
        await item.save();
        res.send(item);
    });

    // Get all items
    app.get('/items', async (req, res) => {
        const items = await Item.find();
        res.send(items);
    });

    // Get particular item by ID
    app.get('/items/id', async (req, res) => {
        const items = await Item.find();
        res.send(items);
    });

    // Update an item by ID
    app.put('/items/:id', async (req, res) => {
        const item = await Item.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.send(item);
    });

    // Delete an item by ID
    app.delete('/items/:id', async (req, res) => {
        await Item.findByIdAndDelete(req.params.id);
        res.send({ message: 'Item deleted' });
    });

    // Start server
    const PORT = 3000;
    app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));

} catch (error) {
    console.log(error.message);
}
