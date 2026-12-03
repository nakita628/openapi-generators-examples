import { os } from '@orpc/server'
import { type } from 'arktype'
import { SubnetIdSchema } from '../components'

export const getActionAttachLoadBalancerToSubnets = os
  .route({
    method: 'GET',
    path: '/#Action=AttachLoadBalancerToSubnets',
    description:
      '<p>Adds one or more subnets to the set of configured subnets for the specified load balancer.</p> <p>The load balancer evenly distributes requests across all registered subnets. For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-manage-subnets.html">Add or Remove Subnets for Your Load Balancer in a VPC</a> in the <i>Classic Load Balancers Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      LoadBalancerName: type('string'),
      Subnets: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(SubnetIdSchema).array(),
      ),
      Action: type("'AttachLoadBalancerToSubnets'"),
      Version: type("'2012-06-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionAttachLoadBalancerToSubnets = os
  .route({
    method: 'POST',
    path: '/#Action=AttachLoadBalancerToSubnets',
    description:
      '<p>Adds one or more subnets to the set of configured subnets for the specified load balancer.</p> <p>The load balancer evenly distributes requests across all registered subnets. For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-manage-subnets.html">Add or Remove Subnets for Your Load Balancer in a VPC</a> in the <i>Classic Load Balancers Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'AttachLoadBalancerToSubnets'"), Version: type("'2012-06-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
