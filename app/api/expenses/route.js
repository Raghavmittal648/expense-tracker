import { client } from '@/lib/sanityClient'
import { NextResponse } from 'next/server'

export async function GET() {
  const expenses = await client.fetch(
    `*[_type == "expense"] | order(_createdAt desc) {
      _id, name, amount, category, date
    }`
  )
  return NextResponse.json(expenses)
}

export async function POST(req) {
  const body = await req.json()
  const doc = {
    _type: 'expense',
    name: body.name,
    amount: body.amount,
    category: body.category,
    date: new Date().toISOString()
  }
  const created = await client.create(doc)
  return NextResponse.json(created)
}