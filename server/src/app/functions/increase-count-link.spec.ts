import crypto from 'node:crypto'
import { increaseAccessCountLink } from '@/app/functions/increase-count-link'
import { NotFoundError } from '@/infra/http/routes/_errors/not-found-error'
import { isRight } from '@/infra/shared/either'
import { getLink } from '@/test/factories/get-link'
import { makeLink } from '@/test/factories/make-link'
import { faker } from '@faker-js/faker'
import { describe, expect, it } from 'vitest'

describe('increase link access count', () => {
  it('should be able to increase access count of a link', async () => {
    const urlPattern = faker.internet.url()
    const id = crypto.randomUUID()

    const link = await makeLink({ id, originalUrl: `${urlPattern}` })

    const sut = await increaseAccessCountLink({ id: link.id })

    expect(isRight(sut)).toBe(true)

    const linkUpdated = await getLink({ id: link.id })

    expect(linkUpdated.accessCount).toBe(1)

    await increaseAccessCountLink({ id: link.id })
    await increaseAccessCountLink({ id: link.id })
    await increaseAccessCountLink({ id: link.id })
    await increaseAccessCountLink({ id: link.id })

    const linkUpdated2 = await getLink({ id: link.id })
    expect(linkUpdated2.accessCount).toBe(5)
  })

  it('should not be able to increase access count of inexistent link', async () => {
    await expect(
      increaseAccessCountLink({ id: crypto.randomUUID() })
    ).rejects.toThrowError(new NotFoundError('Link não encontrado.'))
  })
})
