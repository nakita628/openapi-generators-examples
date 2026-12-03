import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      LoadBalancerArn: v.string(),
      Subnets: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(SubnetIdSchema),
        ),
      ),
      SubnetMappings: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(SubnetMappingSchema),
        ),
      ),
      IpAddressType: v.optional(v.picklist(['ipv4', 'dualstack'])),
      Action: v.literal('SetSubnets'),
      Version: v.literal('2015-12-01'),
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
  .input(v.object({ Action: v.literal('SetSubnets'), Version: v.literal('2015-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
