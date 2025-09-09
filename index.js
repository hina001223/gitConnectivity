const { createServer } = require('http');
const port = 3000;
const server = createServer((req, res) => {
  const url=req.url;
  if(url==="/"){
  res.end('Hello World');
  }
  else if(url==="/home"){
    res.end("welcome to home")
  }
  else if(url==="/home/page"){
    res.end("welcome to page")
  }
  else{
    res.end("no path created")
  }
});
server.listen(port,()=> {
  console.log(`Server running at`);
});