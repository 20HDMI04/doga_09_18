import "bootstrap/dist/css/bootstrap.min.css";
interface Item {
	games: { data: { name: string; rating: number }[] };
	average: string;
}

const res = await fetch("http://[::1]:3000/data");
const data: Item = await res.json();

const app = document.querySelector<HTMLDivElement>("#app")!;
const avg = document.querySelector<HTMLSpanElement>("#avg")!;
avg.innerHTML = `Az átlagos értékelések a játékokon az ${data.average}.`;

const template = document.querySelector<HTMLTemplateElement>("#card-template")!;

const dataList: { name: string; rating: number }[] = data.games.data;

const ratingStars = (stars: number) =>
	"★★★★★☆☆☆☆☆".slice(5 - stars, 10 - stars);

for (const game of dataList) {
	console.log(game);
	const gameEl = template.content.cloneNode(true) as HTMLTemplateElement;
	gameEl.querySelector("#game-title")!.textContent = game.name;
	if (game.rating < 4) {
		(gameEl.querySelector(".card")! as HTMLElement).style.backgroundColor =
			"yellow";
	} else {
		(gameEl.querySelector(".card")! as HTMLElement).style.backgroundColor =
			"lightgreen";
	}
	if (game.name == "Üreges Lovag: Selyemdal") {
		gameEl
			.querySelector("img")!
			.setAttribute(
				"src",
				"https://w0.peakpx.com/wallpaper/864/961/HD-wallpaper-hornet-edge-magazine-edge-magazine-hollow-knight-hornet-silksong.jpg"
			);
	}

	gameEl.querySelector("#stars")!.textContent = `${game.rating} ${ratingStars(
		Math.round(game.rating)
	)}`;
	app.appendChild(gameEl);
}
