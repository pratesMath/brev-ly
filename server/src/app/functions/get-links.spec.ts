import { getLinks } from '@/app/functions/get-links'
import { isRight, unwrapEither } from '@/infra/shared/either'
import { makeLink } from '@/test/factories/make-link'
import { faker } from '@faker-js/faker'
import dayjs from 'dayjs'
import { describe, expect, it } from 'vitest'

describe('get links', () => {
  it('should be able to get the links', async () => {
    const urlPattern = faker.internet.url()

    const link1 = await makeLink({ originalUrl: `${urlPattern}` })
    const link2 = await makeLink({ originalUrl: `${urlPattern}` })
    const link3 = await makeLink({ originalUrl: `${urlPattern}` })
    const link4 = await makeLink({ originalUrl: `${urlPattern}` })
    const link5 = await makeLink({ originalUrl: `${urlPattern}` })

    const sut = await getLinks({ searchQuery: urlPattern })

    expect(isRight(sut)).toBe(true)
    expect(unwrapEither(sut).total).toEqual(5)
    expect(unwrapEither(sut).links).toEqual([
      expect.objectContaining({ id: link5.id }),
      expect.objectContaining({ id: link4.id }),
      expect.objectContaining({ id: link3.id }),
      expect.objectContaining({ id: link2.id }),
      expect.objectContaining({ id: link1.id }),
    ])
  })

  it('should be able to get paginated uploads', async () => {
    const urlPattern = faker.internet.url()

    const link1 = await makeLink({ originalUrl: `${urlPattern}` })
    const link2 = await makeLink({ originalUrl: `${urlPattern}` })
    const link3 = await makeLink({ originalUrl: `${urlPattern}` })
    const link4 = await makeLink({ originalUrl: `${urlPattern}` })
    const link5 = await makeLink({ originalUrl: `${urlPattern}` })

    let sut = await getLinks({
      searchQuery: urlPattern,
      page: 1,
      pageSize: 3,
    })

    expect(isRight(sut)).toBe(true)
    expect(unwrapEither(sut).total).toEqual(5)
    expect(unwrapEither(sut).links).toEqual([
      expect.objectContaining({ id: link5.id }),
      expect.objectContaining({ id: link4.id }),
      expect.objectContaining({ id: link3.id }),
    ])

    sut = await getLinks({
      searchQuery: urlPattern,
      page: 2,
      pageSize: 3,
    })

    expect(isRight(sut)).toBe(true)
    expect(unwrapEither(sut).total).toEqual(5)
    expect(unwrapEither(sut).links).toEqual([
      expect.objectContaining({ id: link2.id }),
      expect.objectContaining({ id: link1.id }),
    ])
  })

  it('should be able to get sorted uploads', async () => {
    const urlPattern = faker.internet.url()

    const link1 = await makeLink({
      originalUrl: `${urlPattern}`,
      createdAt: new Date(),
    })

    const link2 = await makeLink({
      originalUrl: `${urlPattern}`,
      createdAt: dayjs().subtract(1, 'day').toDate(),
    })

    const link3 = await makeLink({
      originalUrl: `${urlPattern}`,
      createdAt: dayjs().subtract(2, 'day').toDate(),
    })

    const link4 = await makeLink({
      originalUrl: `${urlPattern}`,
      createdAt: dayjs().subtract(3, 'day').toDate(),
    })

    const link5 = await makeLink({
      originalUrl: `${urlPattern}`,
      createdAt: dayjs().subtract(4, 'day').toDate(),
    })

    let sut = await getLinks({
      searchQuery: urlPattern,
      sortBy: 'createdAt',
      sortDirection: 'desc',
    })

    expect(isRight(sut)).toBe(true)
    expect(unwrapEither(sut).total).toEqual(5)
    expect(unwrapEither(sut).links).toEqual([
      expect.objectContaining({ id: link1.id }),
      expect.objectContaining({ id: link2.id }),
      expect.objectContaining({ id: link3.id }),
      expect.objectContaining({ id: link4.id }),
      expect.objectContaining({ id: link5.id }),
    ])

    sut = await getLinks({
      searchQuery: urlPattern,
      sortBy: 'createdAt',
      sortDirection: 'asc',
    })

    expect(isRight(sut)).toBe(true)
    expect(unwrapEither(sut).total).toEqual(5)
    expect(unwrapEither(sut).links).toEqual([
      expect.objectContaining({ id: link5.id }),
      expect.objectContaining({ id: link4.id }),
      expect.objectContaining({ id: link3.id }),
      expect.objectContaining({ id: link2.id }),
      expect.objectContaining({ id: link1.id }),
    ])
  })
})
