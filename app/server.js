const express = require("express");
const app = express();

const PORT = process.env.PORT || 3000;

// fast endpoint
app.get("/health", (req, res) => res.status(200).send("OK"));

// realistic-ish endpoint
app.get("/api/items", async (req, res) => {
  // simulate work (50-150ms)
  const delay = 50 + Math.floor(Math.random() * 100);
  await new Promise(r => setTimeout(r, delay));

  res.json({
    items: [
      { id: 1, name: "apple" },
      { id: 2, name: "banana" },
      { id: 3, name: "orange" }
    ]
  });
});

app.listen(PORT, () => console.log(`App listening on port ${PORT}`));
