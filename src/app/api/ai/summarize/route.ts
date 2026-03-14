import { GoogleGenerativeAI } from '@google/generative-ai'
import { NextResponse } from 'next/server'

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '')

export async function POST(req: Request) {
  try {
    const { content } = await req.json()

    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' })
    const prompt = `Summarize the following academic notes concisely, highlighting 3-4 key takeaways. \nNotes:\n${content}`
    
    const result = await model.generateContent(prompt)
    const responseText = result.response.text()

    return NextResponse.json({ summary: responseText })
  } catch (error: any) {
    console.error(error)
    return NextResponse.json({ error: 'Failed to generate summary.' }, { status: 500 })
  }
}
