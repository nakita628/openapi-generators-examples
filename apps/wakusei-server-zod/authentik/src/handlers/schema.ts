import { os } from '@orpc/server'
import * as z from 'zod'
import { FormatEnumSchema, LangEnumSchema } from '../components'

export const getSchema = os
  .route({
    method: 'GET',
    path: '/schema/',
    tags: ['schema'],
    description:
      'OpenApi3 schema for this API. Format can be selected via content negotiation.\n\n- YAML: application/vnd.oai.openapi\n- JSON: application/vnd.oai.openapi+json',
  })
  .input(
    z.object({ format: FormatEnumSchema.exactOptional(), lang: LangEnumSchema.exactOptional() }),
  )
  .output(z.record(z.string(), z.any()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
