import { db } from '@/infra/db'
import { schema } from '@/infra/db/schemas'
import { BadRequestError } from '@/infra/http/routes/_errors/bad-request-error'
import { type Either, makeRight } from '@/infra/shared/either'
import { z } from 'zod'

const createLinkInput = z.object({
  originalUrl: z.string().url(),
  shortUrl: z.string().regex(/^[a-z0-9-]+$/, {
    message:
      'O link encurtado deve conter apenas letras minúsculas, números e hifens.',
  }),
})

type CreateLinkInput = z.input<typeof createLinkInput>

type CreateLinkOutput = {
  id: string
}

export async function createLink(
  input: CreateLinkInput
): Promise<Either<never, CreateLinkOutput>> {
  const { originalUrl, shortUrl } = createLinkInput.parse(input)

  const existingShortLink = await db.query.links.findFirst({
    where: (links, { eq }) => eq(links.shortUrl, shortUrl),
  })

  if (existingShortLink) {
    throw new BadRequestError(
      'O link encurtado já existe. Por favor, escolha outro!'
    )
  }

  const link = await db
    .insert(schema.links)
    .values({
      originalUrl,
      shortUrl,
    })
    .returning()

  return makeRight({
    id: link[0].id,
  })
}
