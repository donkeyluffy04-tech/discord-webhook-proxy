const express = require('express');
const fetch = require('node-fetch');
const app = express();
app.use(express.json());

// Seu webhook real do Discord
const WEBHOOK = "https://discord.com/api/webhooks/1431744635730002014/G5YQMzNP4OHmxkAGxf-vwp80rtmTLXGLk8XzoF3escs-qdoH30acdyRl9J3N0EXPVD4h";

// Chave secreta para o proxy
const PROXY_KEY = "minha-chave123"; // escolha qualquer coisa

app.post('/send', async (req, res) => {
  const key = req.headers['x-proxy-key'] || req.body.key;
  if (key !== PROXY_KEY) return res.status(401).json({error:"Unauthorized"});

  const content = (req.body.content || "").toString().slice(0,2000);
  if (!content) return res.status(400).json({error:"Missing content"});

  try {
    await fetch(WEBHOOK, {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({content})
    });
    res.json({status:"ok"});
  } catch(err) {
    console.error(err);
    res.status(500).json({error:"internal"});
  }
});

app.get('/', (req,res) => res.send("Proxy up!"));

const port = process.env.PORT || 10000;
app.listen(port, ()=>console.log("Proxy listening on port " + port));
