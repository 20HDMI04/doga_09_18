import { DocumentConverter } from "./converts";
import fastify from "fastify";
import fastifyCors from "@fastify/cors";

const app = fastify();
app.register(fastifyCors, {
	origin: "*",
	methods: ["GET", "POST", "PUT", "DELETE"],
});

const converter = new DocumentConverter(
	"C:\\Users\\HDMI\\Documents\\Codings\\backend\\doga_09_18\\backend\\jatek.csv",
	"dest.json"
);
converter.readIn();
converter.descendingOrder();
converter.writeOut();

app.get("/data", async (request, reply) => {
	reply.send({ games: { data: converter.getData() }, average: converter.avg });
});

app.listen({ port: 3000 }, (err, address) => {
	if (err) throw err;
	console.log(`Server listening at ${address}`);
});
