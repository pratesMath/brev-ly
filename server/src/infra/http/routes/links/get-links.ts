import { getLinks } from '@/app/functions/get-links'
import { unwrapEither } from '@/infra/shared/either'
import type {
  FastifyPluginAsyncZod,
  ZodTypeProvider,
} from 'fastify-type-provider-zod'
import { z } from 'zod'

export const getLinksRoute: FastifyPluginAsyncZod = async app => {
  app.withTypeProvider<ZodTypeProvider>().get(
    '/links',
    {
      schema: {
        summary: 'Get links',
        description:
          'Retrieve a list of links with optional filtering, sorting, and pagination.',
        tags: ['Links'],
        querystring: z.object({
          searchQuery: z.string().optional(),
          sortBy: z.enum(['createdAt']).optional(),
          sortDirection: z.enum(['asc', 'desc']).optional(),
          page: z.coerce.number().optional().default(1),
          pageSize: z.coerce.number().optional().default(10),
        }),
        response: {
          200: z
            .object({
              links: z.array(
                z.object({
                  id: z.string(),
                  originalUrl: z.string(),
                  shortUrl: z.string(),
                  accessCount: z.number(),
                  createdAt: z.date(),
                })
              ),
              total: z.number(),
            })
            .describe('OK'),
        },
      },
    },
    async (request, reply) => {
      const { page, pageSize, searchQuery, sortBy, sortDirection } =
        request.query

      const result = await getLinks({
        page,
        pageSize,
        searchQuery,
        sortBy,
        sortDirection,
      })

      const { total, links } = unwrapEither(result)

      return reply.status(200).send({ total, links })
    }
  )
}
