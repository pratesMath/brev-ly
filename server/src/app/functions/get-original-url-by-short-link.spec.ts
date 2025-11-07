import { getOriginalUrlByShortLink } from '@/app/functions/get-original-url-by-short-link'
import { NotFoundError } from '@/infra/http/routes/_errors/not-found-error'
import { isRight, unwrapEither } from '@/infra/shared/either'
import { makeLink } from '@/test/factories/make-link'
import { faker } from '@faker-js/faker'
import { describe, expect, it } from 'vitest'

describe('get link', () => {
  it('should be able to get the original url by short link', async () => {
    const urlPattern = faker.internet.url()
    const shortUrl = faker.internet.domainWord()

    const link = await makeLink({ originalUrl: `${urlPattern}`, shortUrl })

    const sut = await getOriginalUrlByShortLink({ shortUrl })

    expect(isRight(sut)).toBe(true)
    expect(unwrapEither(sut)).toEqual(
      expect.objectContaining({ id: link.id, originalUrl: link.originalUrl })
    )
  })

  it('should not be able to get the original url by short link that does not exist', async () => {
    await expect(
      getOriginalUrlByShortLink({ shortUrl: 'invalid-short-url' })
    ).rejects.toThrowError(new NotFoundError('Link não encontrado.'))
  })
})
