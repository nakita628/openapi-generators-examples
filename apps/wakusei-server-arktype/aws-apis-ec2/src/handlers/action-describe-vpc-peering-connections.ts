import { os } from '@orpc/server'
import { type } from 'arktype'
import { FilterSchema, VpcPeeringConnectionIdSchema } from '../components'

export const getActionDescribeVpcPeeringConnections = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeVpcPeeringConnections',
    description: 'Describes one or more of your VPC peering connections.',
    successDescription: 'Success',
  })
  .input(
    type({
      'Filter?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(FilterSchema).and('unknown')).array(),
      ),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'VpcPeeringConnectionId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(VpcPeeringConnectionIdSchema).and('unknown')).array(),
      ),
      'NextToken?': type('string'),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 5 & number.integer <= 1000'),
      Action: type("'DescribeVpcPeeringConnections'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeVpcPeeringConnections = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeVpcPeeringConnections',
    description: 'Describes one or more of your VPC peering connections.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      Action: type("'DescribeVpcPeeringConnections'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
