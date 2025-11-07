import { env } from '@/env'
import { errorHandler } from '@/infra/http/error-handler'
import { healthCheckRoute } from '@/infra/http/routes/health/health-check'
import { createLinkRoute } from '@/infra/http/routes/links/create-link'
import { deleteLinkByIdRoute } from '@/infra/http/routes/links/delete-link-by-id'
import { exportLinksRoute } from '@/infra/http/routes/links/export-links'
import { getLinksRoute } from '@/infra/http/routes/links/get-links'
import { getOriginalUrlByShortLinkRoute } from '@/infra/http/routes/links/get-original-url-by-short-link'
import { increaseAccessCountLinkRoute } from '@/infra/http/routes/links/increase-count-link'
import { fastifyCors } from '@fastify/cors'
import { fastifySwagger } from '@fastify/swagger'
import scalarUI from '@scalar/fastify-api-reference'
import { fastify } from 'fastify'
import {
  type ZodTypeProvider,
  jsonSchemaTransform,
  serializerCompiler,
  validatorCompiler,
} from 'fastify-type-provider-zod'

const app = fastify().withTypeProvider<ZodTypeProvider>()

app.setValidatorCompiler(validatorCompiler)
app.setSerializerCompiler(serializerCompiler)

app.setErrorHandler(errorHandler)

app.register(fastifyCors, {
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
})

app.register(fastifySwagger, {
  openapi: {
    info: {
      title: 'Brev.ly API',
      description: 'A URL shortener API',
      version: '1.0.0',
    },
  },

  transform: jsonSchemaTransform,
})

app.get('/openapi.json', () => app.swagger())

app.register(scalarUI, {
  routePrefix: '/docs',
  configuration: {
    layout: 'classic',
    theme: 'fastify',
  },
})

// Health
app.register(healthCheckRoute)

// Links
app.register(createLinkRoute)
app.register(exportLinksRoute)
app.register(getLinksRoute)
app.register(getOriginalUrlByShortLinkRoute)
app.register(increaseAccessCountLinkRoute)
app.register(deleteLinkByIdRoute)

app.listen({ port: env.PORT, host: '0.0.0.0' }).then(() => {
  console.log('HTTP server running!')
})
