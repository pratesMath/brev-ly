import crypto from 'node:crypto'
import { deleteLinkById } from '@/app/functions/delete-link-by-id'
import { NotFoundError } from '@/infra/http/routes/_errors/not-found-error'
import { isLeft, isRight } from '@/infra/shared/either'
import { makeLink } from '@/test/factories/make-link'
import { faker } from '@faker-js/faker'
import { describe, expect, it } from 'vitest'

describe('delete links', () => {
  it('should be able to delete a link', async () => {
    const urlPattern = faker.internet.url()

    const link = await makeLink({ originalUrl: `${urlPattern}` })

    const sut = await deleteLinkById({ id: link.id })

    expect(isRight(sut)).toBe(true)
    expect(isLeft(sut)).toBe(false)
  })

  it('should not be able to delete a link that does not exist', async () => {
    await expect(deleteLinkById({ id: crypto.randomUUID() })).rejects.toThrowError(
      new NotFoundError('Link não encontrado.')
    )
  })
})
