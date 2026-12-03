import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionSetIpAddressType = os
  .route({
    method: 'GET',
    path: '/#Action=SetIpAddressType',
    description:
      'Sets the type of IP addresses used by the subnets of the specified load balancer.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      LoadBalancerArn: v.string(),
      IpAddressType: v.picklist(['ipv4', 'dualstack']),
      Action: v.literal('SetIpAddressType'),
      Version: v.literal('2015-12-01'),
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
  .input(v.object({ Action: v.literal('SetIpAddressType'), Version: v.literal('2015-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
