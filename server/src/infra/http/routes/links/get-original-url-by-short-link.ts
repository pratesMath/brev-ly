import { getOriginalUrlByShortLink } from '@/app/functions/get-original-url-by-short-link'
import { unwrapEither } from '@/infra/shared/either'
import type {
  FastifyPluginAsyncZod,
  ZodTypeProvider,
} from 'fastify-type-provider-zod'
import { z } from 'zod'

export const getOriginalUrlByShortLinkRoute: FastifyPluginAsyncZod =
  async app => {
    app.withTypeProvider<ZodTypeProvider>().get(
      '/links/:shortUrl',
      {
        schema: {
          summary: 'Get link by original URL',
          description: 'Retrieve a short link by its original URL.',
          tags: ['Links'],
          params: z.object({
            shortUrl: z.string(),
          }),
          response: {
            200: z
              .object({
                id: z.string().uuid(),
                originalUrl: z.string(),
              })
              .describe('OK'),
            404: z
              .object({
                message: z.string(),
              })
              .describe('NOT FOUND'),
          },
        },
      },
      async (request, reply) => {
        const { shortUrl } = request.params

        const result = await getOriginalUrlByShortLink({ shortUrl })

        const { id, originalUrl } = unwrapEither(result)

        return reply.status(200).send({
          id,
          originalUrl,
        })
      }
    )
  }
