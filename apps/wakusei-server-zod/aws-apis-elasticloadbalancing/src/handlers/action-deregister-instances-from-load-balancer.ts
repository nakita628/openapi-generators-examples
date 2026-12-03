import { os } from '@orpc/server'
import * as z from 'zod'
import { InstanceSchema } from '../components'

export const getActionDeregisterInstancesFromLoadBalancer = os
  .route({
    method: 'GET',
    path: '/#Action=DeregisterInstancesFromLoadBalancer',
    description:
      '<p>Deregisters the specified instances from the specified load balancer. After the instance is deregistered, it no longer receives traffic from the load balancer.</p> <p>You can use <a>DescribeLoadBalancers</a> to verify that the instance is deregistered from the load balancer.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-deregister-register-instances.html">Register or De-Register EC2 Instances</a> in the <i>Classic Load Balancers Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      LoadBalancerName: z.string(),
      Instances: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(InstanceSchema),
      ),
      Action: z.literal('DeregisterInstancesFromLoadBalancer'),
      Version: z.literal('2012-06-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeregisterInstancesFromLoadBalancer = os
  .route({
    method: 'POST',
    path: '/#Action=DeregisterInstancesFromLoadBalancer',
    description:
      '<p>Deregisters the specified instances from the specified load balancer. After the instance is deregistered, it no longer receives traffic from the load balancer.</p> <p>You can use <a>DescribeLoadBalancers</a> to verify that the instance is deregistered from the load balancer.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-deregister-register-instances.html">Register or De-Register EC2 Instances</a> in the <i>Classic Load Balancers Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DeregisterInstancesFromLoadBalancer'),
      Version: z.literal('2012-06-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
