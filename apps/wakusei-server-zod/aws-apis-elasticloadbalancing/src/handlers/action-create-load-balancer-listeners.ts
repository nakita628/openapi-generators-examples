import { os } from '@orpc/server'
import * as z from 'zod'
import { ListenerSchema } from '../components'

export const getActionCreateLoadBalancerListeners = os
  .route({
    method: 'GET',
    path: '/#Action=CreateLoadBalancerListeners',
    description:
      '<p>Creates one or more listeners for the specified load balancer. If a listener with the specified port does not already exist, it is created; otherwise, the properties of the new listener must match the properties of the existing listener.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-listener-config.html">Listeners for Your Classic Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      LoadBalancerName: z.string(),
      Listeners: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(ListenerSchema),
      ),
      Action: z.literal('CreateLoadBalancerListeners'),
      Version: z.literal('2012-06-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateLoadBalancerListeners = os
  .route({
    method: 'POST',
    path: '/#Action=CreateLoadBalancerListeners',
    description:
      '<p>Creates one or more listeners for the specified load balancer. If a listener with the specified port does not already exist, it is created; otherwise, the properties of the new listener must match the properties of the existing listener.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-listener-config.html">Listeners for Your Classic Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('CreateLoadBalancerListeners'),
      Version: z.literal('2012-06-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
