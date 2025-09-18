/// <reference path="../node_modules/@types/node/fs.d.ts" />
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

interface GameJson {
	average: number;
	games: { name: string; rating: number }[];
}

export class DocumentConverter {
	srcUrl: string;
	destUrl: string;
	dataList: string[];
	dataDictionary: string[][];
	finalData: [string, number][];
	avg: number;

	constructor(srcUrl: string, destUrl: string) {
		this.srcUrl = srcUrl;
		this.destUrl = destUrl;
		this.dataList = [];
		this.dataDictionary = [];
		this.finalData = [];
		this.avg = 0;
	}

	readIn(): void {
		const data = readFileSync(this.srcUrl, "utf-8");
		this.dataList = data.split("\r\n");
		this.dataList.shift();
		for (const element of this.dataList) {
			if (element === "") {
				this.dataList.splice(this.dataList.indexOf(element), 1);
			}
		}

		this.dataDictionary = this.dataList.map((e) => e.split(","));
		for (const element of this.dataDictionary) {
			this.finalData.push([element[0], parseFloat(element[1])]);
		}

		let sum = 0;
		for (const element of this.finalData) {
			sum += element[1];
		}
		this.avg = (sum / this.finalData.length).toFixed(2) as unknown as number;
	}

	descendingOrder(): void {
		this.finalData.sort((a, b) => b[1] - a[1]);
	}

	getData(): { name: string; rating: number }[] {
		return this.finalData.map((e) => ({ name: e[0], rating: e[1] }));
	}

	writeOut(): void {
		let JsonString: GameJson = {
			average: this.avg,
			games: this.finalData.map((e) => ({ name: e[0], rating: e[1] })),
		};
		try {
			writeFileSync(
				".\\public\\data.json",
				JSON.stringify(JsonString, null, 2)
			);
		} catch (error) {
			try {
				mkdirSync(".\\public", { recursive: true });
				writeFileSync(
					".\\public\\data.json",
					JSON.stringify(JsonString, null, 2)
				);
			} catch (error) {
				throw new Error("Failed to create directory or write file.");
			}
		}
	}
}
