import { parentPort, workerData } from "worker_threads";
import grpc from "@grpc/grpc-js";
import protoLoader from "@grpc/proto-loader";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
if (!workerData) {
  parentPort?.postMessage({ error: "❌ workerData tidak diterima dari main thread" });
  process.exit(1);
}

const { bentuk, params } = workerData;

const PROTO_PATH = path.join(__dirname, "calculator.proto");
const packageDef = protoLoader.loadSync(PROTO_PATH, {});
const bangunDatar = grpc.loadPackageDefinition(packageDef).bangunDatar;

// Inisialisasi client gRPC
const client = new bangunDatar.HitungService(
  "localhost:50051",
  grpc.credentials.createInsecure()
);

// Fungsi pemanggilan sesuai bentuk
function hitung(callback) {
  if (!bentuk || !params) {
    return callback(new Error("Data bentuk atau params tidak lengkap"), null);
  }

  switch (bentuk.toLowerCase()) {
    case "persegi":
      client.LuasPersegi(params, callback);
      break;
    case "persegi panjang":
    case "persegi_panjang":
      client.LuasPersegiPanjang(params, callback);
      break;
    case "segitiga":
      client.LuasSegitiga(params, callback);
      break;
    case "lingkaran":
      client.LuasLingkaran(params, callback);
      break;
    default:
      callback(new Error(`Bentuk '${bentuk}' tidak dikenal`), null);
  }
}

hitung((err, res) => {
  if (err) {
    console.error("❌ Worker error:", err.message);
    parentPort?.postMessage({ error: err.message });
  } else {
    console.log(`✅ Worker menghitung ${bentuk} → hasil: ${res.hasil}`);
    parentPort?.postMessage({ hasil: res.hasil });
  }
});
