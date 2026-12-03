import { os } from '@orpc/server'
import * as z from 'zod'

export const getDocsSchema = os
  .route({
    method: 'GET',
    path: '/docs/schema/',
    tags: ['docs'],
    description:
      'OpenApi3 schema for this API. Format can be selected via content negotiation.\n\n- YAML: application/vnd.oai.openapi\n- JSON: application/vnd.oai.openapi+json',
  })
  .input(
    z.object({
      format: z.enum(['json', 'yaml']).exactOptional(),
      lang: z
        .enum(['de', 'en', 'es', 'et', 'fi', 'fr', 'it', 'lt', 'lv', 'pl', 'ru', 'sv'])
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
