const http = require("http");
const { v4: uuidv4 } = require("uuid");

const PORT = 3000;

const server = http.createServer((req, res) => {

  const url = req.url;

  // GET /
  if (url === "/") {
    res.writeHead(200, {"Content-Type": "text/plain"});
    res.end("Welcome to Sudheer HTTP Server");
  }

  // GET /html
  else if (url === "/html") {

    res.writeHead(200, { "Content-Type": "text/html" });

    res.end(`
<!DOCTYPE html>
<html>
<head>
</head>
<body>
<h1>Any fool can write code that a computer can understand. Good programmers write code that humans can understand.</h1>
<p> - Martin Fowler</p>
</body>
</html>
`);
  }

  // GET /json
  else if (url === "/json") {

    res.writeHead(200, { "Content-Type": "application/json" });

    const jsonData = {
      slideshow: {
        author: "Yours Truly",
        date: "date of publication",
        slides: [
          {
            title: "Wake up to WonderWidgets!",
            type: "all"
          },
          {
            items: [
              "Why <em>WonderWidgets</em> are great",
              "Who <em>buys</em> WonderWidgets"
            ],
            title: "Overview",
            type: "all"
          }
        ],
        title: "Sample Slide Show"
      }
    };

    res.end(JSON.stringify(jsonData));
  }

  // GET /uuid
  else if (url === "/uuid") {

    res.writeHead(200, { "Content-Type": "application/json" });

    res.end(JSON.stringify({
      uuid: uuidv4()
    }));
  }

  // GET /status/{status_code}
  else if (url.startsWith("/status/")) {

    const statusCode = parseInt(url.split("/")[2]);

    res.writeHead(statusCode, { "Content-Type": "text/plain" });

    res.end(`Response with status code ${statusCode}`);
  }

  // GET /delay/{delay_in_seconds}
  else if (url.startsWith("/delay/")) {

    const delay = parseInt(url.split("/")[2]);

    setTimeout(() => {

      res.writeHead(200, { "Content-Type": "text/plain" });

      res.end(`Response sent after ${delay} seconds delay`);

    }, delay * 1000);
  }

  // Route not found
  else {

    res.writeHead(404, { "Content-Type": "text/plain" });

    res.end("Route not found");
  }

});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
