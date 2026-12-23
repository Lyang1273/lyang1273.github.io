const UPSTREAM_URL = "https://api.lyang.de5.net/status/windows";

export async function onRequestGet() {
    const headers = {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "no-store",
        "Access-Control-Allow-Origin": "*"
    };

    try {
        const response = await fetch(UPSTREAM_URL, {
            headers: { "Accept": "application/json" }
        });
        const body = await response.text();

        return new Response(body, {
            status: response.status,
            headers
        });
    } catch (error) {
        return new Response(JSON.stringify({ error: "upstream_unavailable" }), {
            status: 502,
            headers
        });
    }
}
