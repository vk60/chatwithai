 import OpenAI from "openai";
 const openai=new OpenAI({apikey:process.env.OPENAI_API_KEY});
 export async function POST(request){
    try {
        const {message}=await request.json()
       const completion= await openai.chat.completions.create({
            model:"gpt-5",
            messages:[{role:'user',content:message}]
        })
        return Response.json({response:completion.choices[0].message.content})
    } catch (error) {
        return Response.json({error:"Failed to prtocess request"},{status:500})
 }
}