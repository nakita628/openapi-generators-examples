import { os } from '@orpc/server'
import * as v from 'valibot'
import { FormatEnumSchema, LangEnumSchema } from '../components'

export const getSchema = os
  .route({
    method: 'GET',
    path: '/schema/',
    tags: ['schema'],
    description:
      'OpenApi3 schema for this API. Format can be selected via content negotiation.\n\n- YAML: application/vnd.oai.openapi\n- JSON: application/vnd.oai.openapi+json',
  })
  .input(v.object({ format: v.optional(FormatEnumSchema), lang: v.optional(LangEnumSchema) }))
  .output(v.record(v.string(), v.any()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
