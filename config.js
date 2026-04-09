const SUPABASE_URL = "https://omlidugomfxjakncfriu.supabase.co";
const SUPABASE_KEY = "sb_publishable_Ik3g5MO6b7RTccm4bVT9Vw_DDhTYSkJ";

async function supabaseCall(endpoint, method = 'GET', body = null) {
    const options = {
        method: method,
        headers: {
            'apikey': SUPABASE_KEY,
            'Authorization': `Bearer ${SUPABASE_KEY}`,
            'Content-Type': 'application/json',
            'Prefer': 'return=representation'
        }
    };
    if (body) options.body = JSON.stringify(body);

    const response = await fetch(`${SUPABASE_URL}/rest/v1/${endpoint}`, options);
    return await response.json();
}