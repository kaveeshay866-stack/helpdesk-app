const express = require('express');
const bodyParser = require('body-parser');
const methodOverride = require('method-override');
const app = express();

app.set('view engine', 'ejs');
app.use(bodyParser.urlencoded({ extended: true }));
app.use(methodOverride('_method'));

// දත්ත තාවකාලිකව තබා ගැනීමට Array එකක්
let tickets = [];
let nextId = 1;

// මුල් පිටුවට ආ විට ටිකට් ලැයිස්තුවට යොමු කරයි
app.get('/', (req, res) => res.redirect('/tickets'));

// 1. View Tickets Page: සියලුම ටිකට් පෙන්වන පිටුව
app.get('/tickets', (req, res) => {
    res.render('index', { tickets: tickets });
});

// 2. Create Ticket Page: පෝරමය (Form) පෙන්වන පිටුව
app.get('/tickets/new', (req, res) => {
    res.render('new');
});

// 3. Save Ticket: දත්ත ලැබුණු පසු එය සේව් කිරීම
app.post('/tickets', (req, res) => {
    const { name, title, description, priority } = req.body;
    tickets.push({ 
        id: nextId++, 
        name, 
        title, 
        description, 
        priority, 
        status: 'Open' // Default status
    });
    res.redirect('/tickets'); // සේව් කළ පසු ලැයිස්තුවට යයි
});

// 4. Admin Panel: Status එක වෙනස් කිරීම (Update)
app.put('/tickets/:id', (req, res) => {
    const ticket = tickets.find(t => t.id == req.params.id);
    if (ticket) ticket.status = req.body.status;
    res.redirect('/tickets');
});

// 5. Delete Tickets: ටිකට් එකක් මකා දැමීම
app.delete('/tickets/:id', (req, res) => {
    tickets = tickets.filter(t => t.id != req.params.id);
    res.redirect('/tickets');
});

app.listen(3000, () => console.log('Server is running on http://localhost:3000'));