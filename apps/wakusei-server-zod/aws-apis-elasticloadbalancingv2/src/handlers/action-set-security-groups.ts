import { os } from '@orpc/server'
import * as z from 'zod'
import { SecurityGroupIdSchema } from '../components'

export const getActionSetSecurityGroups = os
  .route({
    method: 'GET',
    path: '/#Action=SetSecurityGroups',
    description:
      "<p>Associates the specified security groups with the specified Application Load Balancer. The specified security groups override the previously associated security groups.</p> <p>You can't specify a security group for a Network Load Balancer or Gateway Load Balancer.</p>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      LoadBalancerArn: z.string(),
      SecurityGroups: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(SecurityGroupIdSchema),
      ),
      Action: z.literal('SetSecurityGroups'),
      Version: z.literal('2015-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionSetSecurityGroups = os
  .route({
    method: 'POST',
    path: '/#Action=SetSecurityGroups',
    description:
      "<p>Associates the specified security groups with the specified Application Load Balancer. The specified security groups override the previously associated security groups.</p> <p>You can't specify a security group for a Network Load Balancer or Gateway Load Balancer.</p>",
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('SetSecurityGroups'), Version: z.literal('2015-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
