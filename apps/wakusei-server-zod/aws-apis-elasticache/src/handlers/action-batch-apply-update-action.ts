import { os } from '@orpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

export const getActionBatchApplyUpdateAction = os
  .route({
    method: 'GET',
    path: '/#Action=BatchApplyUpdateAction',
    description:
      'Apply the service update. For more information on service updates and applying them, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/applying-updates.html">Applying Service Updates</a>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ReplicationGroupIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(StringSchema).max(20),
        )
        .exactOptional(),
      CacheClusterIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(StringSchema).max(20),
        )
        .exactOptional(),
      ServiceUpdateName: z.string(),
      Action: z.literal('BatchApplyUpdateAction'),
      Version: z.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionBatchApplyUpdateAction = os
  .route({
    method: 'POST',
    path: '/#Action=BatchApplyUpdateAction',
    description:
      'Apply the service update. For more information on service updates and applying them, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/applying-updates.html">Applying Service Updates</a>.',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('BatchApplyUpdateAction'), Version: z.literal('2015-02-02') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
