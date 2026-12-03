import { os } from '@orpc/server'
import { type } from 'arktype'
import { FilterSchema, VpcEndpointServiceIdSchema } from '../components'

export const getActionDescribeVpcEndpointServiceConfigurations = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeVpcEndpointServiceConfigurations',
    description:
      'Describes the VPC endpoint service configurations in your account (your services).',
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ServiceId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(VpcEndpointServiceIdSchema).and('unknown')).array(),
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
      Action: type("'DescribeVpcEndpointServiceConfigurations'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeVpcEndpointServiceConfigurations = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeVpcEndpointServiceConfigurations',
    description:
      'Describes the VPC endpoint service configurations in your account (your services).',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      Action: type("'DescribeVpcEndpointServiceConfigurations'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
