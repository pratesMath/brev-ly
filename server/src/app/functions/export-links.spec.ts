import crypto from 'node:crypto'
import { exportLinks } from '@/app/functions/export-links'
import { isRight, unwrapEither } from '@/infra/shared/either'
import * as upload from '@/infra/storage/upload-file-to-storage'
import { makeLink } from '@/test/factories/make-link'
import { faker } from '@faker-js/faker'
import { describe, expect, it, vi } from 'vitest'

describe('export links', () => {
  it('should be able to export links', async () => {
    const uploadStub = vi
      .spyOn(upload, 'uploadFileToStorage')
      .mockImplementationOnce(async () => {
        return {
          key: `${crypto.randomUUID()}.csv`,
          url: 'http://example.com/file.csv',
        }
      })

    const urlPattern = faker.internet.url()

    const link1 = await makeLink({ originalUrl: `${urlPattern}` })
    const link2 = await makeLink({ originalUrl: `${urlPattern}` })
    const link3 = await makeLink({ originalUrl: `${urlPattern}` })
    const link4 = await makeLink({ originalUrl: `${urlPattern}` })
    const link5 = await makeLink({ originalUrl: `${urlPattern}` })

    const sut = await exportLinks({
      searchQuery: urlPattern,
    })

    const generatedCSVStream = uploadStub.mock.calls[0][0].contentStream
    const csvAsString = await new Promise<string>((resolve, reject) => {
      const chunks: Buffer[] = []

      generatedCSVStream.on('data', (chunk: Buffer) => {
        chunks.push(chunk)
      })

      generatedCSVStream.on('end', () => {
        resolve(Buffer.concat(chunks).toString('utf-8'))
      })

      generatedCSVStream.on('error', err => {
        reject(err)
      })
    })

    const csvAsArray = csvAsString
      .trim()
      .split('\n')
      .map(row => row.split(','))

    expect(isRight(sut)).toBe(true)
    expect(unwrapEither(sut).reportUrl).toBe('http://example.com/file.csv')
    expect(csvAsArray).toEqual([
      ['ID', 'Original URL', 'Short URL', 'Access Count', 'Created at'],
      [
        link1.id,
        link1.originalUrl,
        link1.shortUrl,
        link1.accessCount?.toString(),
        expect.any(String),
      ],
      [
        link2.id,
        link2.originalUrl,
        link2.shortUrl,
        link2.accessCount?.toString(),
        expect.any(String),
      ],
      [
        link3.id,
        link3.originalUrl,
        link3.shortUrl,
        link3.accessCount?.toString()?.toString(),
        expect.any(String),
      ],
      [
        link4.id,
        link4.originalUrl,
        link4.shortUrl,
        link4.accessCount?.toString(),
        expect.any(String),
      ],
      [
        link5.id,
        link5.originalUrl,
        link5.shortUrl,
        link5.accessCount?.toString(),
        expect.any(String),
      ],
    ])
  })
})
