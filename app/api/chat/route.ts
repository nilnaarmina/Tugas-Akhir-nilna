import { NextRequest, NextResponse } from 'next/server'
import Groq from 'groq-sdk'
import { verifySession } from '@/lib/session'
import prisma from '@/lib/prisma'

export async function POST(request: NextRequest) {
  console.log('🔵 Chat API called')
  console.log('🔍 Checking GROQ_API_KEY...')
  console.log('📋 GROQ_API_KEY value:', process.env.GROQ_API_KEY ? `${process.env.GROQ_API_KEY.substring(0, 10)}...` : 'UNDEFINED')
  console.log('📋 All env keys:', Object.keys(process.env).filter(k => k.includes('GROQ')))
  
  try {
    // Check if API key is configured
    if (!process.env.GROQ_API_KEY || process.env.GROQ_API_KEY === 'your-groq-api-key-here') {
      console.error('❌ GROQ_API_KEY belum dikonfigurasi!')
      console.log('📝 Ikuti langkah di GROQ_SETUP.md untuk setup API key')
      return NextResponse.json(
        { error: 'Groq API key belum dikonfigurasi. Silakan tambahkan GROQ_API_KEY di file .env' },
        { status: 500 }
      )
    }

    console.log('✅ API key configured')

    const session = await verifySession()
    if (!session) {
      console.error('❌ No session found')
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    console.log('✅ Session valid:', session.userId)

    const { message } = await request.json()

    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 })
    }

    console.log('📨 Message received:', message)

    const groq = new Groq({
      apiKey: process.env.GROQ_API_KEY,
      timeout: 30000, // 30 second timeout
    })

    console.log('🔍 Fetching user data...')

    // Get user data with profile
    const user = await prisma.user.findUnique({
      where: { id: session.userId },
      include: { profile: true },
    })

    if (!user) {
      console.error('❌ User not found')
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    console.log('✅ User data fetched')

    // Build context about user
    const userContext = `
User Information:
- Email: ${user.email}
- Role: ${user.role}
- Account created: ${user.createdAt.toLocaleDateString()}
- Has profile photo: ${user.profile?.fotoProfil ? 'Yes' : 'No'}
`

    const systemPrompt = `Kamu adalah AI assistant yang membantu user di aplikasi dashboard. 
Kamu punya akses ke informasi user saat ini dan bisa membantu mereka dengan pertanyaan tentang akun, profile, dan bantuan umum.

${userContext}

Jawab dalam Bahasa Indonesia yang ramah, singkat, dan membantu. Jika ditanya tentang data user, gunakan informasi di atas.
Jika user bertanya tentang fitur aplikasi, jelaskan dengan jelas dan mudah dipahami.`

    console.log('🤖 Calling Groq API...')

    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: 'system',
          content: systemPrompt,
        },
        {
          role: 'user',
          content: message,
        },
      ],
      model: 'llama-3.3-70b-versatile',
      temperature: 0.7,
      max_tokens: 1024,
    })

    console.log('✅ Groq API response received')

    const reply = chatCompletion.choices[0]?.message?.content || 'Maaf, saya tidak bisa menghasilkan respons. Silakan coba lagi.'

    console.log('✅ Sending reply to client')

    return NextResponse.json({ reply })
  } catch (error) {
    console.error('❌ Chat API error:', error)
    
    // More specific error messages
    if (error instanceof Error) {
      console.error('Error message:', error.message)
      console.error('Error stack:', error.stack)
      
      if (error.message.includes('API key')) {
        return NextResponse.json(
          { error: 'API key tidak valid. Silakan cek GROQ_API_KEY di .env' },
          { status: 500 }
        )
      }
      if (error.message.includes('rate limit')) {
        return NextResponse.json(
          { error: 'Terlalu banyak request. Tunggu sebentar dan coba lagi.' },
          { status: 429 }
        )
      }
      if (error.message.includes('timeout')) {
        return NextResponse.json(
          { error: 'Request timeout. Silakan coba lagi.' },
          { status: 408 }
        )
      }
    }
    
    return NextResponse.json(
      { error: 'Gagal memproses pesan. Silakan coba lagi.' },
      { status: 500 }
    )
  }
}
