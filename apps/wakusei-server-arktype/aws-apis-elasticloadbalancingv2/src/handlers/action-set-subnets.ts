import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      LoadBalancerArn: type('string'),
      'Subnets?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(SubnetIdSchema).array(),
      ),
      'SubnetMappings?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(SubnetMappingSchema).array(),
      ),
      'IpAddressType?': type("'ipv4' | 'dualstack'"),
      Action: type("'SetSubnets'"),
      Version: type("'2015-12-01'"),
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
  .input(type({ Action: type("'SetSubnets'"), Version: type("'2015-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
