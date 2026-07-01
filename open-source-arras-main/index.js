// This tells the game to use Render's port, or 3000 if Render isn't there
const port = process.env.PORT || 3000;

server.listen(port, () => {
    console.log("Server is listening on port " + port);
    });