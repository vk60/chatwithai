import OpenAI from "openai";
const openai=new OpenAI({apiKey:process.env.OPENAI_API_KEY});
export async function POST(request){
    try {
        const {message}=await request.json();
        const stream=await openai.chat.completions.create({
            model:"gpt-5",
            messages:[{role:"user",content:message}],
            stream:true
        })
        const encoder=new TextEncoder()
        const readable=new ReadableStream({
            async startTransition(controller){
                for await(const chunk of stream){
                    const content=chunk.choices[0]?.delta?.content||""
                    if(content){
                       controller.enqueue(encoder.encode( `data:${JSON.stringify({content})}\n\n` )) 
                    }
                }
                controller.close()
            }
        })
        return new Response(readable,{headeers:{
            'Content-Type':"text/event-stream",
            'Cache-control':'no-cache',
            'Connection':"keep-alive"
        }})
        
    } catch (error) {
        return Response.json({
            errror:"Failed to process request",
        },{status:500})
    }
}