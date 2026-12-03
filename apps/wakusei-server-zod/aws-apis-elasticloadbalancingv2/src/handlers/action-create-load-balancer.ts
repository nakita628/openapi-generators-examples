import { os } from '@orpc/server'
import * as z from 'zod'
import {
  SecurityGroupIdSchema,
  SubnetIdSchema,
  SubnetMappingSchema,
  TagSchema,
} from '../components'

export const getActionCreateLoadBalancer = os
  .route({
    method: 'GET',
    path: '/#Action=CreateLoadBalancer',
    description:
      '<p>Creates an Application Load Balancer, Network Load Balancer, or Gateway Load Balancer.</p> <p>For more information, see the following:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/application-load-balancers.html">Application Load Balancers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/network-load-balancers.html">Network Load Balancers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/gateway-load-balancers.html">Gateway Load Balancers</a> </p> </li> </ul> <p>This operation is idempotent, which means that it completes at most one time. If you attempt to create multiple load balancers with the same settings, each call succeeds.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Name: z.string(),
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
      SecurityGroups: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(SecurityGroupIdSchema),
        )
        .exactOptional(),
      Scheme: z.enum(['internet-facing', 'internal']).exactOptional(),
      Tags: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TagSchema).min(1),
        )
        .exactOptional(),
      Type: z.enum(['application', 'network', 'gateway']).exactOptional(),
      IpAddressType: z.enum(['ipv4', 'dualstack']).exactOptional(),
      CustomerOwnedIpv4Pool: z
        .string()
        .regex(/^(ipv4pool-coip-)[a-zA-Z0-9]+$/)
        .max(256)
        .exactOptional(),
      Action: z.literal('CreateLoadBalancer'),
      Version: z.literal('2015-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateLoadBalancer = os
  .route({
    method: 'POST',
    path: '/#Action=CreateLoadBalancer',
    description:
      '<p>Creates an Application Load Balancer, Network Load Balancer, or Gateway Load Balancer.</p> <p>For more information, see the following:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/application-load-balancers.html">Application Load Balancers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/network-load-balancers.html">Network Load Balancers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/gateway-load-balancers.html">Gateway Load Balancers</a> </p> </li> </ul> <p>This operation is idempotent, which means that it completes at most one time. If you attempt to create multiple load balancers with the same settings, each call succeeds.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('CreateLoadBalancer'), Version: z.literal('2015-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
