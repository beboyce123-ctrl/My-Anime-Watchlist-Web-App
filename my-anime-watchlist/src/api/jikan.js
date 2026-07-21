const BASE_URL = "https://api.jikan.moe/v4";

export async function searchAnime(query) {
    const res = await fetch(`${BASE_URL}/anime?q=${encodeURIComponent(query)}&limit=10`);
    if (!res.ok) {
        throw new Error(`Jikan API error: ${res.status}`);
    }
    const data = await res.json();
    return data.data;
}

export async function getAnimeById(id) {
    const res = await fetch(`${BASE_URL}/anime/${id}`);
    if (!res.ok) {
        throw new Error(`Jikan API error: ${res.status}`);
    }
    const data = await res.json();
    return data.data;
}