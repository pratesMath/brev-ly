import { db } from '@/infra/db'
import { schema } from '@/infra/db/schemas'
import { eq } from 'drizzle-orm'

type GetLinkInput = {
  id: string
}

export async function getLink(input: GetLinkInput) {
  const result = await db
    .select()
    .from(schema.links)
    .where(eq(schema.links.id, input.id))

  return result[0]
}
