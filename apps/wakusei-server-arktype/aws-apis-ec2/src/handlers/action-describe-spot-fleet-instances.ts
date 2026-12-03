import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDescribeSpotFleetInstances = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeSpotFleetInstances',
    description: 'Describes the running instances for the specified Spot Fleet.',
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'NextToken?': type('string'),
      SpotFleetRequestId: type('string'),
      Action: type("'DescribeSpotFleetInstances'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeSpotFleetInstances = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeSpotFleetInstances',
    description: 'Describes the running instances for the specified Spot Fleet.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DescribeSpotFleetInstances'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
