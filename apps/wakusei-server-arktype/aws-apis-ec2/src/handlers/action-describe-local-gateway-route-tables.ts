import { os } from '@orpc/server'
import { type } from 'arktype'
import { FilterSchema, LocalGatewayRoutetableIdSchema } from '../components'

export const getActionDescribeLocalGatewayRouteTables = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeLocalGatewayRouteTables',
    description:
      'Describes one or more local gateway route tables. By default, all local gateway route tables are described. Alternatively, you can filter the results.',
    successDescription: 'Success',
  })
  .input(
    type({
      'LocalGatewayRouteTableId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(LocalGatewayRoutetableIdSchema).and('unknown')).array(),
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
      Action: type("'DescribeLocalGatewayRouteTables'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeLocalGatewayRouteTables = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeLocalGatewayRouteTables',
    description:
      'Describes one or more local gateway route tables. By default, all local gateway route tables are described. Alternatively, you can filter the results.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      Action: type("'DescribeLocalGatewayRouteTables'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
