import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  FilterSchema,
  LocalGatewayRouteTableVirtualInterfaceGroupAssociationIdSchema,
} from '../components'

export const getActionDescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociations = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociations',
    description:
      'Describes the associations between virtual interface groups and local gateway route tables.',
    successDescription: 'Success',
  })
  .input(
    type({
      'LocalGatewayRouteTableVirtualInterfaceGroupAssociationId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(LocalGatewayRouteTableVirtualInterfaceGroupAssociationIdSchema).and('unknown'),
        ).array(),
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
      Action: type("'DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociations'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociations = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociations',
    description:
      'Describes the associations between virtual interface groups and local gateway route tables.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      Action: type("'DescribeLocalGatewayRouteTableVirtualInterfaceGroupAssociations'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
