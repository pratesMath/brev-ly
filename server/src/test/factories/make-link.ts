import { db } from '@/infra/db'
import { schema } from '@/infra/db/schemas'
import { fakerPT_BR as faker } from '@faker-js/faker'
import type { InferInsertModel } from 'drizzle-orm'

export async function makeLink(
  overrides?: Partial<InferInsertModel<typeof schema.links>>
) {
  const originalUrl = faker.internet.url()
  const shortUrl = faker.internet.domainWord()

  const result = await db
    .insert(schema.links)
    .values({
      originalUrl,
      shortUrl,
      accessCount: 0,
      ...overrides,
    })
    .returning()

  return result[0]
}
