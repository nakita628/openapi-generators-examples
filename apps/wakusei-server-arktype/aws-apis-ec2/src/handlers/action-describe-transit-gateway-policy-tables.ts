import { os } from '@orpc/server'
import { type } from 'arktype'
import { FilterSchema, TransitGatewayPolicyTableIdSchema } from '../components'

export const getActionDescribeTransitGatewayPolicyTables = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeTransitGatewayPolicyTables',
    description: 'Describes one or more transit gateway route policy tables. ',
    successDescription: 'Success',
  })
  .input(
    type({
      'TransitGatewayPolicyTableIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TransitGatewayPolicyTableIdSchema).and('unknown')).array(),
      ),
      'Filter?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(FilterSchema).and('unknown')).array(),
      ),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 5 & number.integer <= 1000'),
      'NextToken?': type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'DescribeTransitGatewayPolicyTables'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeTransitGatewayPolicyTables = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeTransitGatewayPolicyTables',
    description: 'Describes one or more transit gateway route policy tables. ',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      Action: type("'DescribeTransitGatewayPolicyTables'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
