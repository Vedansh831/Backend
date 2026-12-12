import express from "express";

const app = express();

const port = process.env.PORT || 3000;

// app.get('/', (req, res) => {
//     res.send('Server is running');
// });

app.get('/api/jokes', (req, res) => {
    const jokes = [
    {
        id: 1,
        title: "The Programmer",
        content: "Why do programmers prefer dark mode? Because light attracts bugs!"
    },
    {
        id: 2,
        title: "The Computer",
        content: "Why did the computer go to the doctor? Because it had a virus!"
    },
    {
        id: 3,
        title: "The Math Book",
        content: "Why was the math book sad? Because it had too many problems!"
    },
    {
        id: 4,
        title: "The Chicken",
        content: "Why did the chicken join a band? Because it had the drumsticks!"
    },
    {
        id: 5,
        title: "The JavaScript",
        content: "Why did JavaScript developers wear glasses? Because they couldn't C#!"
    }
];
    res.send(jokes)
})


app.listen(port, () => {
    console.log(`Server is listening on port : ${port}`)
});
