const https = require('https');
https.get('https://www.clim34.fr/', (res) => {
  let data = '';
  res.on('data', (chunk) => data += chunk);
  res.on('end', () => {
    const header = data.substring(data.indexOf('<header'), data.indexOf('</header>') + 9);
    const footer = data.substring(data.indexOf('<footer'), data.indexOf('</footer>') + 9);
    console.log("---HEADER---");
    console.log(header);
    console.log("---FOOTER---");
    console.log(footer);
  });
});
