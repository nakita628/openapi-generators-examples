import { os } from '@orpc/server'
import { type } from 'arktype'
import { MetadataOutputBodySchema } from '../components'

export const getMetadata = os
  .route({
    method: 'GET',
    path: '/metadata',
    tags: ['metadata'],
    summary: 'Get metadata',
    successDescription: 'Metric metadata retrieved successfully.',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'limit_per_metric?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'metric?': type('string'),
    }),
  )
  .output(MetadataOutputBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
