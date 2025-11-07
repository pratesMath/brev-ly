import { increaseAccessCountLink } from '@/app/functions/increase-count-link'
import type {
  FastifyPluginAsyncZod,
  ZodTypeProvider,
} from 'fastify-type-provider-zod'
import { z } from 'zod'

export const increaseAccessCountLinkRoute: FastifyPluginAsyncZod =
  async app => {
    app.withTypeProvider<ZodTypeProvider>().patch(
      '/links/:id',
      {
        schema: {
          summary: 'Access count of a link',
          description: 'Increase access count of a link',
          tags: ['Links'],
          params: z.object({
            id: z.string().uuid(),
          }),
          response: {
            204: z.null().describe('NO CONTENT'),
            404: z
              .object({
                message: z.string(),
              })
              .describe('NOT FOUND'),
          },
        },
      },
      async (request, reply) => {
        const { id } = request.params

        await increaseAccessCountLink({ id })

        return reply.status(204).send()
      }
    )
  }
