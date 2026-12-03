import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      ClusterIdentifier: type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      FeatureType: type("'spectrum' | 'concurrency-scaling' | 'cross-region-datasharing'"),
      LimitType: type("'time' | 'data-scanned'"),
      Amount: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Period?': type("'daily' | 'weekly' | 'monthly'"),
      'BreachAction?': type("'log' | 'emit-metric' | 'disable'"),
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).and('unknown')).array(),
      ),
      Action: type("'CreateUsageLimit'"),
      Version: type("'2012-12-01'"),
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
  .input(type({ Action: type("'CreateUsageLimit'"), Version: type("'2012-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
