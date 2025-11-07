import { createLink } from '@/app/functions/create-link'
import { unwrapEither } from '@/infra/shared/either'
import type {
  FastifyPluginAsyncZod,
  ZodTypeProvider,
} from 'fastify-type-provider-zod'
import { z } from 'zod'

export const createLinkRoute: FastifyPluginAsyncZod = async app => {
  app.withTypeProvider<ZodTypeProvider>().post(
    '/links',
    {
      schema: {
        summary: 'Create a link',
        description: 'Create a link',
        tags: ['Links'],
        body: z.object({
          originalUrl: z.string().url(),
          shortUrl: z.string().regex(/^[a-z0-9-]+$/, {
            message:
              'O shortUrl deve conter apenas letras minúsculas, números e hifens.',
          }),
        }),
        response: {
          201: z
            .object({
              id: z.string().uuid(),
            })
            .describe('CREATED'),
          400: z
            .object({
              message: z.string(),
            })
            .describe('BAD_REQUEST'),
        },
      },
    },
    async (request, reply) => {
      const { originalUrl, shortUrl } = request.body

      const result = await createLink({ originalUrl, shortUrl })

      const { id } = unwrapEither(result)

      return reply.status(201).send({ id })
    }
  )
}
