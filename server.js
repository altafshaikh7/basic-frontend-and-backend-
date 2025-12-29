import express from 'express';

const app = express();
app.use(express.static('dist'));

app.get('/',(req,res) =>{
    res.send('server is ready'); // test route
})

// get a list of 5 jokes

app.get('/api/jokes',(req,res) =>{
    const jokes = [
        {
            id:1,
            joke: "Why don't scientists trust atoms? Because they make up everything!",
            content: "this is joke content"
        },
        {
            id:2,
            joke: "What do you call a fake noodle? An impasta!",
            content: "this is joke content"
        },
        {
            id:3,
            joke: "Why did the scarecrow win an award? Because he was outstanding in his field!",
            content: "this is joke content"
        },
        {
            id:4,
            joke: "How does a penguin build its house? Igloos it together!",
            content: "this is joke content"
        },
        {
            id:5,
            joke: "Why don't skeletons fight each other? They don't have the guts!",
            content: "this is joke content"
        }
    ];
    res.json(jokes);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`serve at http://localhost:${PORT}`);
} );