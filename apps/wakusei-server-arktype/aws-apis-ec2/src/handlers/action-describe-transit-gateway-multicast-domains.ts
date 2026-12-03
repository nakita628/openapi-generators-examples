import { os } from '@orpc/server'
import { type } from 'arktype'
import { FilterSchema, TransitGatewayMulticastDomainIdSchema } from '../components'

export const getActionDescribeTransitGatewayMulticastDomains = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeTransitGatewayMulticastDomains',
    description: 'Describes one or more transit gateway multicast domains.',
    successDescription: 'Success',
  })
  .input(
    type({
      'TransitGatewayMulticastDomainIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TransitGatewayMulticastDomainIdSchema).and('unknown')).array(),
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
      Action: type("'DescribeTransitGatewayMulticastDomains'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeTransitGatewayMulticastDomains = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeTransitGatewayMulticastDomains',
    description: 'Describes one or more transit gateway multicast domains.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      Action: type("'DescribeTransitGatewayMulticastDomains'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
