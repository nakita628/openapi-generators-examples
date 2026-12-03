import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      limit_per_metric: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      metric: v.optional(v.string()),
    }),
  )
  .output(MetadataOutputBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
