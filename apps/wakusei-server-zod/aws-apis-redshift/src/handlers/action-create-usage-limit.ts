import { os } from '@orpc/server'
import * as z from 'zod'
import { TagSchema } from '../components'

export const getActionCreateUsageLimit = os
  .route({
    method: 'GET',
    path: '/#Action=CreateUsageLimit',
    description:
      'Creates a usage limit for a specified Amazon Redshift feature on a cluster. The usage limit is identified by the returned usage limit identifier.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ClusterIdentifier: z.string().max(2147483647),
      FeatureType: z.enum(['spectrum', 'concurrency-scaling', 'cross-region-datasharing']),
      LimitType: z.enum(['time', 'data-scanned']),
      Amount: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      Period: z.enum(['daily', 'weekly', 'monthly']).exactOptional(),
      BreachAction: z.enum(['log', 'emit-metric', 'disable']).exactOptional(),
      Tags: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TagSchema, z.any())),
        )
        .exactOptional(),
      Action: z.literal('CreateUsageLimit'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateUsageLimit = os
  .route({
    method: 'POST',
    path: '/#Action=CreateUsageLimit',
    description:
      'Creates a usage limit for a specified Amazon Redshift feature on a cluster. The usage limit is identified by the returned usage limit identifier.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('CreateUsageLimit'), Version: z.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
