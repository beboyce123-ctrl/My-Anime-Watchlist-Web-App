const ANILIST_URL = "https://graphql.anilist.co";

async function anilistFetch(query, variables = {}) {
    const res = await fetch(ANILIST_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ query, variables }),
    });
    const json = await res.json();
    if (json.errors) throw new Error(json.errors[0].message);
    return json.data;
}

export async function getTopAnime(page = 1, perPage = 18) {
    const query = `
    query ($page: Int, $perPage: Int) {
      Page(page: $page, perPage: $perPage) {
        pageInfo { hasNextPage }
        media(sort: POPULARITY_DESC, type: ANIME, isAdult: false, genre_not_in: ["Ecchi"]) {
          id
          title { romaji english }
          coverImage { large }
          averageScore
          genres
          status
        }
      }
    }
  `;
    const data = await anilistFetch(query, { page, perPage });
    return data.Page;
}

export async function getReleasingAnime(page = 1, perPage = 18) {
    const query = `
    query ($page: Int, $perPage: Int) {
      Page(page: $page, perPage: $perPage) {
        pageInfo { hasNextPage }
        media(sort: POPULARITY_DESC, type: ANIME, status: RELEASING, isAdult: false, genre_not_in: ["Ecchi"]) {
          id
          title { romaji english }
          coverImage { large }
          averageScore
          genres
          status
          nextAiringEpisode {
            episode
            airingAt
            timeUntilAiring
          }
        }
      }
    }
  `;
    const data = await anilistFetch(query, { page, perPage });
    return data.Page;
}

export async function searchAnime(search, page = 1, perpage = 12) {
    const query = `
    query ($search: String, $page: Int) {
      Page(page: $page, perPage: 12) {
        pageInfo { hasNextPage }
        media(search: $search, type: ANIME, isAdult: false, genre_not_in: ["Ecchi"]) {
          id
          title { romaji english }
          coverImage { large }
          averageScore
          status
        }
      }
    }
  `;
    const data = await anilistFetch(query, { search, page });
    return data.Page;
}

export async function getAnimeById(id) {
    const query = `
    query ($id: Int) {
      Media(id: $id, type: ANIME, isAdult: false, genre_not_in: ["Ecchi"]) {
        id
        title { romaji english }
        coverImage { large }
        bannerImage
        description
        averageScore
        episodes
        status
        genres
        studios { nodes { name } }
      }
    }
  `;
    const data = await anilistFetch(query, { id });
    return data.Media;
}