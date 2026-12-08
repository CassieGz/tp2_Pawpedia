export default async function handler(req,res) {
    const r = await fetch(
        "https://api.thedogapi.com/v1/breeds",
        {headers : {"x-api-key": process.env.DOG_API_KEY},
    });
    res.setHeader("Cache-Control", "s-maxage=86400,stale-while-revalidate");
    res.status(r.status).json(await r.json());   
}