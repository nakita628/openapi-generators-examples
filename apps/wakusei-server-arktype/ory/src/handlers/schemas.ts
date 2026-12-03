import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'per_page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'page_size?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 500n || ctx.mustBe('at most 500')),
      'page_token?': type('string'),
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
  .input(type({ id: type('string') }))
  .output(IdentitySchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
