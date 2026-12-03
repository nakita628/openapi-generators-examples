import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      LoadBalancerName: type('string'),
      Listeners: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ListenerSchema).array(),
      ),
      Action: type("'CreateLoadBalancerListeners'"),
      Version: type("'2012-06-01'"),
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
  .input(type({ Action: type("'CreateLoadBalancerListeners'"), Version: type("'2012-06-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
