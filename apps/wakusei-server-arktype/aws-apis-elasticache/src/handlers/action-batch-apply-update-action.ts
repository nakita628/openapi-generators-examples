import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'ReplicationGroupIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).array()).and(type('unknown[] <= 20')),
      ),
      'CacheClusterIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).array()).and(type('unknown[] <= 20')),
      ),
      ServiceUpdateName: type('string'),
      Action: type("'BatchApplyUpdateAction'"),
      Version: type("'2015-02-02'"),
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
  .input(type({ Action: type("'BatchApplyUpdateAction'"), Version: type("'2015-02-02'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
