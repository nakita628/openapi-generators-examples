import { os } from '@orpc/server'
import * as z from 'zod'
import { SubnetIdSchema, SubnetMappingSchema } from '../components'

export const getActionSetSubnets = os
  .route({
    method: 'GET',
    path: '/#Action=SetSubnets',
    description:
      '<p>Enables the Availability Zones for the specified public subnets for the specified Application Load Balancer or Network Load Balancer. The specified subnets replace the previously enabled subnets.</p> <p>When you specify subnets for a Network Load Balancer, you must include all subnets that were enabled previously, with their existing configurations, plus any additional subnets.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      LoadBalancerArn: z.string(),
      Subnets: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(SubnetIdSchema),
        )
        .exactOptional(),
      SubnetMappings: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(SubnetMappingSchema),
        )
        .exactOptional(),
      IpAddressType: z.enum(['ipv4', 'dualstack']).exactOptional(),
      Action: z.literal('SetSubnets'),
      Version: z.literal('2015-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionSetSubnets = os
  .route({
    method: 'POST',
    path: '/#Action=SetSubnets',
    description:
      '<p>Enables the Availability Zones for the specified public subnets for the specified Application Load Balancer or Network Load Balancer. The specified subnets replace the previously enabled subnets.</p> <p>When you specify subnets for a Network Load Balancer, you must include all subnets that were enabled previously, with their existing configurations, plus any additional subnets.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('SetSubnets'), Version: z.literal('2015-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
