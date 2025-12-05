import grpc from "@grpc/grpc-js";
import protoLoader from "@grpc/proto-loader";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PROTO_PATH = path.join(__dirname, "calculator.proto");
const packageDefinition = protoLoader.loadSync(PROTO_PATH, {});
const bangunDatarProto = grpc.loadPackageDefinition(packageDefinition).bangunDatar;

const client = new bangunDatarProto.HitungService(
  "localhost:50051",
  grpc.credentials.createInsecure()
);
client.LuasPersegi({ sisi: 4 }, (err, res) => {
  console.log("Luas Persegi:", res.hasil);
});
client.LuasPersegiPanjang({ panjang: 5, lebar: 3 }, (err, res) => {
  console.log("Luas Persegi Panjang:", res.hasil);
});
client.LuasSegitiga({ alas: 6, tinggi: 4 }, (err, res) => {
  console.log("Luas Segitiga:", res.hasil);
});
client.LuasLingkaran({ jari_jari: 7 }, (err, res) => {
  console.log("Luas Lingkaran:", res.hasil);
});
