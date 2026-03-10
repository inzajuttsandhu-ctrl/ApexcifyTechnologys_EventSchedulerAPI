const events = require('../data/events');

exports.getEvents = (req, res) => {
    const sortedEvents = events.sort(
        (a, b) => new Date(a.date) - new Date(b.date)
    );
    res.json(sortedEvents);
};

exports.createEvent = (req, res) => {
    const { title, date, description } = req.body;

    if (!title || !date || !description) {
        return res.status(400).json({ message: 'All fields required' });
    }

    const today = new Date();
    const eventDate = new Date(date);

    if (eventDate < today) {
        return res.status(400).json({ message: 'Date cannot be in the past' });
    }

    const newEvent = {
        id: events.length + 1,
        title,
        date,
        description
    };

    events.push(newEvent);
    res.status(201).json(newEvent);
};