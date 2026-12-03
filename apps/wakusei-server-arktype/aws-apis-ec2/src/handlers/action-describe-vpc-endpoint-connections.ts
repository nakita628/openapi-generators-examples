import { os } from '@orpc/server'
import { type } from 'arktype'
import { FilterSchema } from '../components'

export const getActionDescribeVpcEndpointConnections = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeVpcEndpointConnections',
    description:
      'Describes the VPC endpoint connections to your VPC endpoint services, including any endpoints that are pending your acceptance.',
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'Filter?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(FilterSchema).and('unknown')).array(),
      ),
      'MaxResults?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'NextToken?': type('string'),
      Action: type("'DescribeVpcEndpointConnections'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeVpcEndpointConnections = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeVpcEndpointConnections',
    description:
      'Describes the VPC endpoint connections to your VPC endpoint services, including any endpoints that are pending your acceptance.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      Action: type("'DescribeVpcEndpointConnections'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
