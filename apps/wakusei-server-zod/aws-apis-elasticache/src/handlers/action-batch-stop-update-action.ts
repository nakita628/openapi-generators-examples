import { os } from '@orpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

export const getActionBatchStopUpdateAction = os
  .route({
    method: 'GET',
    path: '/#Action=BatchStopUpdateAction',
    description:
      'Stop the service update. For more information on service updates and stopping them, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/stopping-self-service-updates.html">Stopping Service Updates</a>.',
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
      Action: z.literal('BatchStopUpdateAction'),
      Version: z.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionBatchStopUpdateAction = os
  .route({
    method: 'POST',
    path: '/#Action=BatchStopUpdateAction',
    description:
      'Stop the service update. For more information on service updates and stopping them, see <a href="https://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/stopping-self-service-updates.html">Stopping Service Updates</a>.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('BatchStopUpdateAction'), Version: z.literal('2015-02-02') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
