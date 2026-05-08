import { client } from '@/lib/sanityClient'
import { NextResponse } from 'next/server'

export async function DELETE(req, { params }) {
  await client.delete(params.id)
  return NextResponse.json({ success: true })
}