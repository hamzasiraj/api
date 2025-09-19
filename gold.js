export default async function handler(req, res) {
  const response = await fetch("https://goldpricez.com/api/rates/currency/usd", {
    headers: {
      "x-access-token": "633c0fb594c160e1b18ad59f7c83fed3633c0fb5"
    }
  });
  const data = await response.json();
  res.status(200).json(data);
}
