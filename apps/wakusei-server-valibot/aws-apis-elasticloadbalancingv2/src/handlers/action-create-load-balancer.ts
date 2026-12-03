import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      Name: v.string(),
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
      SecurityGroups: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(SecurityGroupIdSchema),
        ),
      ),
      Scheme: v.optional(v.picklist(['internet-facing', 'internal'])),
      Tags: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TagSchema),
          v.minLength(1),
        ),
      ),
      Type: v.optional(v.picklist(['application', 'network', 'gateway'])),
      IpAddressType: v.optional(v.picklist(['ipv4', 'dualstack'])),
      CustomerOwnedIpv4Pool: v.optional(
        v.pipe(v.string(), v.regex(/^(ipv4pool-coip-)[a-zA-Z0-9]+$/), v.maxCodePoints(256)),
      ),
      Action: v.literal('CreateLoadBalancer'),
      Version: v.literal('2015-12-01'),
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
  .input(v.object({ Action: v.literal('CreateLoadBalancer'), Version: v.literal('2015-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
