import express from "express";
import { Worker } from "worker_threads";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());

// Endpoint /geometry
app.post("/geometry", async (req, res) => {
  const { bentuk, params } = req.body;

  if (!bentuk || !params) {
    return res.status(400).json({ error: "Request body harus berisi 'bentuk' dan 'params'" });
  }

  // Membuat 4 worker threads
  const workerPath = path.join(__dirname, "worker.js");

  const results = await Promise.all(
    Array.from({ length: 4 }, () => {
      return new Promise((resolve, reject) => {
        const worker = new Worker(workerPath, {
          workerData: { bentuk, params },
        });

        worker.on("message", (hasil) => resolve(hasil));
        worker.on("error", reject);
        worker.on("exit", (code) => {
          if (code !== 0) reject(new Error(`Worker berhenti dengan kode ${code}`));
        });
      });
    })
  );

  // Gabungkan hasil semua worker (misal ambil rata-rata)
  const total = results.reduce((acc, val) => acc + val.hasil, 0) / results.length;

  res.json({
    bentuk,
    hasil_per_worker: results,
    hasil_rata_rata: total,
  });
});

// Jalankan server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server API berjalan di http://localhost:${PORT}`);
});
