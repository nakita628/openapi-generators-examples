import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      LoadBalancerName: z.string(),
      Subnets: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(SubnetIdSchema),
      ),
      Action: z.literal('AttachLoadBalancerToSubnets'),
      Version: z.literal('2012-06-01'),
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
  .input(
    z.object({
      Action: z.literal('AttachLoadBalancerToSubnets'),
      Version: z.literal('2012-06-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
