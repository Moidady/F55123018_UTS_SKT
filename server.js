import grpc from "@grpc/grpc-js";
import protoLoader from "@grpc/proto-loader";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load proto file
const PROTO_PATH = path.join(__dirname, "calculator.proto");
const packageDefinition = protoLoader.loadSync(PROTO_PATH, {});
const bangunDatarProto = grpc.loadPackageDefinition(packageDefinition).bangunDatar;

// Implementasi fungsi
const serverImpl = {
  LuasPersegi: (call, callback) => {
    const { sisi } = call.request;
    const hasil = Math.pow(sisi, 2);
    callback(null, { hasil });
  },

  LuasPersegiPanjang: (call, callback) => {
    const { panjang, lebar } = call.request;
    const hasil = panjang * lebar;
    callback(null, { hasil });
  },

  LuasSegitiga: (call, callback) => {
    const { alas, tinggi } = call.request;
    const hasil = 0.5 * alas * tinggi;
    callback(null, { hasil });
  },

  LuasLingkaran: (call, callback) => {
    const { jari_jari } = call.request;
    const hasil = Math.PI * Math.pow(jari_jari, 2);
    callback(null, { hasil });
  },
};

// Jalankan server
const server = new grpc.Server();
server.addService(bangunDatarProto.HitungService.service, serverImpl);
const PORT = "50051";

server.bindAsync(
  `0.0.0.0:${PORT}`,
  grpc.ServerCredentials.createInsecure(),
  () => {
    console.log(`🚀 Server gRPC berjalan di port ${PORT}`);
  }
);
