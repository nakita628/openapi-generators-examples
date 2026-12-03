import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionGetAssociatedIpv6PoolCidrs = os
  .route({
    method: 'GET',
    path: '/#Action=GetAssociatedIpv6PoolCidrs',
    description:
      'Gets information about the IPv6 CIDR block associations for a specified IPv6 address pool.',
    successDescription: 'Success',
  })
  .input(
    type({
      PoolId: type('string'),
      'NextToken?': type('string'),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'GetAssociatedIpv6PoolCidrs'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetAssociatedIpv6PoolCidrs = os
  .route({
    method: 'POST',
    path: '/#Action=GetAssociatedIpv6PoolCidrs',
    description:
      'Gets information about the IPv6 CIDR block associations for a specified IPv6 address pool.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      Action: type("'GetAssociatedIpv6PoolCidrs'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
