export default async function handler(req, res) {
  const query = new URLSearchParams(req.query).toString();
  const url = `https://naveropenapi.apigw.ntruss.com/map-static/v2/raster?${query}`;

  const response = await fetch(url, {
    headers: {
      'X-NCP-APIGW-API-KEY-ID': 'z7obv9rdd3',
      'X-NCP-APIGW-API-KEY': 'hF2rGsMfrbIC26IDf93E6Tp1O93YFvj0NtRwWMWj'
    }
  });

  const buffer = await response.arrayBuffer();
  res.setHeader('Content-Type', 'image/png');
  res.send(Buffer.from(buffer));
}
