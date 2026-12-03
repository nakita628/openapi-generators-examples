import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionSetIpAddressType = os
  .route({
    method: 'GET',
    path: '/#Action=SetIpAddressType',
    description:
      'Sets the type of IP addresses used by the subnets of the specified load balancer.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      LoadBalancerArn: z.string(),
      IpAddressType: z.enum(['ipv4', 'dualstack']),
      Action: z.literal('SetIpAddressType'),
      Version: z.literal('2015-12-01'),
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
  .input(z.object({ Action: z.literal('SetIpAddressType'), Version: z.literal('2015-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
