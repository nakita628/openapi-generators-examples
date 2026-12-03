import { os } from '@orpc/server'
import { type } from 'arktype'
import { FilterSchema, LocalGatewayIdSchema } from '../components'

export const getActionDescribeLocalGateways = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeLocalGateways',
    description:
      'Describes one or more local gateways. By default, all local gateways are described. Alternatively, you can filter the results.',
    successDescription: 'Success',
  })
  .input(
    type({
      'LocalGatewayId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(LocalGatewayIdSchema).and('unknown')).array(),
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
      Action: type("'DescribeLocalGateways'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeLocalGateways = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeLocalGateways',
    description:
      'Describes one or more local gateways. By default, all local gateways are described. Alternatively, you can filter the results.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      Action: type("'DescribeLocalGateways'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
