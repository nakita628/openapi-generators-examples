import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      Name: type('string'),
      'Subnets?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(SubnetIdSchema).array(),
      ),
      'SubnetMappings?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(SubnetMappingSchema).array(),
      ),
      'SecurityGroups?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(SecurityGroupIdSchema).array(),
      ),
      'Scheme?': type("'internet-facing' | 'internal'"),
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).array()).and(type('unknown[] >= 1')),
      ),
      'Type?': type("'application' | 'network' | 'gateway'"),
      'IpAddressType?': type("'ipv4' | 'dualstack'"),
      'CustomerOwnedIpv4Pool?': type('string')
        .and(/^(ipv4pool-coip-)[a-zA-Z0-9]+$/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      Action: type("'CreateLoadBalancer'"),
      Version: type("'2015-12-01'"),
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
  .input(type({ Action: type("'CreateLoadBalancer'"), Version: type("'2015-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
