import { db } from '@/infra/db'
import { schema } from '@/infra/db/schemas'
import { NotFoundError } from '@/infra/http/routes/_errors/not-found-error'
import { type Either, makeRight } from '@/infra/shared/either'
import { eq } from 'drizzle-orm'
import { z } from 'zod'

const deleteLinkInput = z.object({
  id: z.string(),
})

type DeleteLinkInput = z.input<typeof deleteLinkInput>

export async function deleteLinkById(
  input: DeleteLinkInput
): Promise<Either<never, null>> {
  const { id } = deleteLinkInput.parse(input)

  const link = await db.query.links.findFirst({
    where: (links, { eq }) => eq(links.id, id),
  })

  if (!link) {
    throw new NotFoundError('Link não encontrado.')
  }

  await db.delete(schema.links).where(eq(schema.links.id, id))

  return makeRight(null)
}
