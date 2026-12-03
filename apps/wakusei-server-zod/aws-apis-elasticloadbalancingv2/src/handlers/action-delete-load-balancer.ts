import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteLoadBalancer = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteLoadBalancer',
    description:
      "<p>Deletes the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer. Deleting a load balancer also deletes its listeners.</p> <p>You can't delete a load balancer if deletion protection is enabled. If the load balancer does not exist or has already been deleted, the call succeeds.</p> <p>Deleting a load balancer does not affect its registered targets. For example, your EC2 instances continue to run and are still registered to their target groups. If you no longer need these EC2 instances, you can stop or terminate them.</p>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      LoadBalancerArn: z.string(),
      Action: z.literal('DeleteLoadBalancer'),
      Version: z.literal('2015-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteLoadBalancer = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteLoadBalancer',
    description:
      "<p>Deletes the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer. Deleting a load balancer also deletes its listeners.</p> <p>You can't delete a load balancer if deletion protection is enabled. If the load balancer does not exist or has already been deleted, the call succeeds.</p> <p>Deleting a load balancer does not affect its registered targets. For example, your EC2 instances continue to run and are still registered to their target groups. If you no longer need these EC2 instances, you can stop or terminate them.</p>",
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('DeleteLoadBalancer'), Version: z.literal('2015-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
