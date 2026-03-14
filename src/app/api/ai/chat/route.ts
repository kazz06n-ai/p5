import { GoogleGenerativeAI } from '@google/generative-ai'
import { NextResponse } from 'next/server'

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '')

export async function POST(req: Request) {
  try {
    const { messages } = await req.json()
    const latestMessage = messages[messages.length - 1].content

    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' })
    const prompt = `You are BatchMind, an AI academic assistant for engineering students at an Indian university. Be concise, helpful, and encouraging. \nUser: ${latestMessage}`
    
    const result = await model.generateContent(prompt)
    const responseText = result.response.text()

    return NextResponse.json({ reply: responseText })
  } catch (error: any) {
    console.error(error)
    return NextResponse.json({ error: 'Failed to communicate with AI core.' }, { status: 500 })
  }
}
