import clientPromise from "@/lib/mongodb"

export async function POST() {

    const client = await clientPromise()
    const db = client.db("TinnyURL")
    const collection = db.collection("url")



    return Response.json({
        message: 'Next.js',
    })
}