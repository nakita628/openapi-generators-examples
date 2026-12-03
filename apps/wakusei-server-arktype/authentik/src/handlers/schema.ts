import { os } from '@orpc/server'
import { type } from 'arktype'
import { FormatEnumSchema, LangEnumSchema } from '../components'

export const getSchema = os
  .route({
    method: 'GET',
    path: '/schema/',
    tags: ['schema'],
    description:
      'OpenApi3 schema for this API. Format can be selected via content negotiation.\n\n- YAML: application/vnd.oai.openapi\n- JSON: application/vnd.oai.openapi+json',
  })
  .input(type({ 'format?': FormatEnumSchema, 'lang?': LangEnumSchema }))
  .output(type({ '[string]': 'unknown' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
