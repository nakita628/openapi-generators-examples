import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      ClusterIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      FeatureType: v.picklist(['spectrum', 'concurrency-scaling', 'cross-region-datasharing']),
      LimitType: v.picklist(['time', 'data-scanned']),
      Amount: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      Period: v.optional(v.picklist(['daily', 'weekly', 'monthly'])),
      BreachAction: v.optional(v.picklist(['log', 'emit-metric', 'disable'])),
      Tags: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([TagSchema, v.any()])),
        ),
      ),
      Action: v.literal('CreateUsageLimit'),
      Version: v.literal('2012-12-01'),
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
  .input(v.object({ Action: v.literal('CreateUsageLimit'), Version: v.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
