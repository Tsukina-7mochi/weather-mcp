const API_BASE = "https://weather.tsukumijima.net/api/forecast";
const CITY_CODES = "https://weather.tsukumijima.net/primary_area.xml";

export async function getWeather(cityCode: string): Promise<string> {
	const res = await fetch(`${API_BASE}?city=${cityCode}`, {
		headers: { Accept: "application/json" },
	});

	if (!res.ok) {
		throw new Error(
			`Error fetching weather data from upstream server: ${res.statusText}`,
		);
	}

	return res.text();
}

export async function getCityCodes(): Promise<string> {
	const res = await fetch(CITY_CODES);

	if (!res.ok) {
		throw new Error(
			`Error fetching city codes from upstream server: ${res.statusText}`,
		);
	}

	return res.text();
}
