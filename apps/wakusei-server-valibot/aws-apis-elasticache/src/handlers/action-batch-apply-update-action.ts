import { os } from '@orpc/server'
import * as v from 'valibot'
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
      Action: v.literal('BatchApplyUpdateAction'),
      Version: v.literal('2015-02-02'),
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
    v.object({ Action: v.literal('BatchApplyUpdateAction'), Version: v.literal('2015-02-02') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
