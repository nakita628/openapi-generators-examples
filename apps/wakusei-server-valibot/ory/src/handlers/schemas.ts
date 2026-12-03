import { os } from '@orpc/server'
import * as v from 'valibot'
import { IdentitySchemaSchema, IdentitySchemasSchema } from '../components'

export const getSchemas = os
  .route({
    method: 'GET',
    path: '/schemas',
    tags: ['identity'],
    summary: 'Get all Identity Schemas',
    description: 'Returns a list of all identity schemas currently in use.',
    successDescription: 'List Identity JSON Schemas Response',
  })
  .input(
    v.object({
      per_page: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(1000n),
          ),
          '250',
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      page_size: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(500n),
          ),
          '250',
        ),
      ),
      page_token: v.optional(v.string()),
    }),
  )
  .output(IdentitySchemasSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSchemasId = os
  .route({
    method: 'GET',
    path: '/schemas/{id}',
    tags: ['identity'],
    summary: 'Get Identity JSON Schema',
    description: 'Return a specific identity schema.',
    successDescription: 'identitySchema',
  })
  .input(v.object({ id: v.string() }))
  .output(IdentitySchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
