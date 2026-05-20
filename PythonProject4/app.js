const http = require('http');
const PORT = 5000;

const server = http.createServer((req, res) => {
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.writeHead(200);
    res.end(JSON.stringify({ status: "alive", message: "Hello from Kubernetes Backend!" }));
});

// This keep-alive server prevents the container from instantly exiting
server.listen(PORT, '0.0.0.0', () => {
    console.log(`Backend web server is running permanently on port ${PORT}`);
});