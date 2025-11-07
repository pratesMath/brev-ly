import { createLink } from '@/app/functions/create-link'
import { isRight, unwrapEither } from '@/infra/shared/either'
import { faker } from '@faker-js/faker'
import { describe, expect, it } from 'vitest'

describe('create link', () => {
  it('should be able to create a link', async () => {
    const originalUrl = faker.internet.url()
    const shortUrl = faker.internet.domainWord()

    const sut = await createLink({ originalUrl, shortUrl })

    expect(isRight(sut)).toBe(true)
    expect(unwrapEither(sut)).toEqual(
      expect.objectContaining({ id: expect.any(String) })
    )
  })
})
