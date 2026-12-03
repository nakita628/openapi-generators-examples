import { os } from '@orpc/server'
import { type } from 'arktype'

export const getDocsSchema = os
  .route({
    method: 'GET',
    path: '/docs/schema/',
    tags: ['docs'],
    description:
      'OpenApi3 schema for this API. Format can be selected via content negotiation.\n\n- YAML: application/vnd.oai.openapi\n- JSON: application/vnd.oai.openapi+json',
  })
  .input(
    type({
      'format?': type("'json' | 'yaml'"),
      'lang?': type(
        "'de' | 'en' | 'es' | 'et' | 'fi' | 'fr' | 'it' | 'lt' | 'lv' | 'pl' | 'ru' | 'sv'",
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
