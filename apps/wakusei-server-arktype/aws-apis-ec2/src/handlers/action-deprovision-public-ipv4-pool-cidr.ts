import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeprovisionPublicIpv4PoolCidr = os
  .route({
    method: 'GET',
    path: '/#Action=DeprovisionPublicIpv4PoolCidr',
    description: 'Deprovision a CIDR from a public IPv4 pool.',
    successDescription: 'Success',
  })
  .input(
    type({
      'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      PoolId: type('string'),
      Cidr: type('string'),
      Action: type("'DeprovisionPublicIpv4PoolCidr'"),
      Version: type("'2016-11-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeprovisionPublicIpv4PoolCidr = os
  .route({
    method: 'POST',
    path: '/#Action=DeprovisionPublicIpv4PoolCidr',
    description: 'Deprovision a CIDR from a public IPv4 pool.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeprovisionPublicIpv4PoolCidr'"), Version: type("'2016-11-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
