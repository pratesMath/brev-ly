import type {
  FastifyPluginAsyncZod,
  ZodTypeProvider,
} from 'fastify-type-provider-zod'
import z from 'zod'

export const healthCheckRoute: FastifyPluginAsyncZod = async app => {
  app.withTypeProvider<ZodTypeProvider>().get(
    '/health',
    {
      schema: {
        summary: 'Health check endpoint',
        description:
          'A simple health check endpoint to verify the server is running.',
        tags: ['Health'],
        response: {
          200: z
            .object({
              message: z.string(),
            })
            .describe('OK'),
        },
      },
    },
    async (_, reply) => {
      await reply.status(200).send({ message: 'OK' })
    }
  )
}
