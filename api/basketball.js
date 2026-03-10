export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.status(200).end();

  const { path, ...queryParams } = req.query;
  if (!path) return res.status(400).json({ error: "Falta path" });

  const qs = new URLSearchParams(queryParams).toString();
  const url = `https://v2.nba.api-sports.io${path}${qs ? "?" + qs : ""}`;

  try {
    const apiRes = await fetch(url, {
      headers: {
        "x-apisports-key": process.env.NBA_KEY,
        "Accept": "application/json",
      },
    });
    const data = await apiRes.json();
    return res.status(200).json(data);
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
}
