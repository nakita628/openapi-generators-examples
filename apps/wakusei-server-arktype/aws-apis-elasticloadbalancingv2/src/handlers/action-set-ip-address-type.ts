import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionSetIpAddressType = os
  .route({
    method: 'GET',
    path: '/#Action=SetIpAddressType',
    description:
      'Sets the type of IP addresses used by the subnets of the specified load balancer.',
    successDescription: 'Success',
  })
  .input(
    type({
      LoadBalancerArn: type('string'),
      IpAddressType: type("'ipv4' | 'dualstack'"),
      Action: type("'SetIpAddressType'"),
      Version: type("'2015-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionSetIpAddressType = os
  .route({
    method: 'POST',
    path: '/#Action=SetIpAddressType',
    description:
      'Sets the type of IP addresses used by the subnets of the specified load balancer.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'SetIpAddressType'"), Version: type("'2015-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
