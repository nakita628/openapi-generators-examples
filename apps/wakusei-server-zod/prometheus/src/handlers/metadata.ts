import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      limit_per_metric: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      metric: z.string().exactOptional(),
    }),
  )
  .output(MetadataOutputBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
