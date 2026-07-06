const express = require('express');
const app = express();
const port = process.env.PORT || 3001;
app.use(express.json());

app.get('/health', (req, res) => res.json({ status: 'ok' }));
app.get('/orders', (req, res) => res.json([]));

if (require.main === module) {
  app.listen(port, () => console.log(`Server listening on ${port}`));
}

module.exports = app;
