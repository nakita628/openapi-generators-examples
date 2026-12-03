import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      ReplicationGroupIds: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(StringSchema),
          v.maxLength(20),
        ),
      ),
      CacheClusterIds: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(StringSchema),
          v.maxLength(20),
        ),
      ),
      ServiceUpdateName: v.string(),
      Action: v.literal('BatchStopUpdateAction'),
      Version: v.literal('2015-02-02'),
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
  .input(v.object({ Action: v.literal('BatchStopUpdateAction'), Version: v.literal('2015-02-02') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
