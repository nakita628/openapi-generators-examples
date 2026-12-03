import { os } from '@orpc/server'
import { type } from 'arktype'
import { EgressOnlyInternetGatewayIdSchema, FilterSchema } from '../components'

export const getActionDescribeEgressOnlyInternetGateways = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeEgressOnlyInternetGateways',
    description: 'Describes one or more of your egress-only internet gateways.',
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'EgressOnlyInternetGatewayId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(EgressOnlyInternetGatewayIdSchema).and('unknown')).array(),
      ),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 5 & number.integer <= 255'),
      'NextToken?': type('string'),
      'Filter?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(FilterSchema).and('unknown')).array(),
      ),
      Action: type("'DescribeEgressOnlyInternetGateways'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeEgressOnlyInternetGateways = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeEgressOnlyInternetGateways',
    description: 'Describes one or more of your egress-only internet gateways.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      Action: type("'DescribeEgressOnlyInternetGateways'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
