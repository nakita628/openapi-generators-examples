import { os } from '@orpc/server'
import { type } from 'arktype'
import { FilterSchema } from '../components'

export const getActionDescribeClientVpnAuthorizationRules = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeClientVpnAuthorizationRules',
    description: 'Describes the authorization rules for a specified Client VPN endpoint.',
    successDescription: 'Success',
  })
  .input(
    type({
      ClientVpnEndpointId: type('string'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'NextToken?': type('string'),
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
      Action: type("'DescribeClientVpnAuthorizationRules'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeClientVpnAuthorizationRules = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeClientVpnAuthorizationRules',
    description: 'Describes the authorization rules for a specified Client VPN endpoint.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      Action: type("'DescribeClientVpnAuthorizationRules'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
