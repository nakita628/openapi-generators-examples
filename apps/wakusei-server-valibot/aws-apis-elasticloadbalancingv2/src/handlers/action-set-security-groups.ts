import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      LoadBalancerArn: v.string(),
      SecurityGroups: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(SecurityGroupIdSchema),
      ),
      Action: v.literal('SetSecurityGroups'),
      Version: v.literal('2015-12-01'),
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
  .input(v.object({ Action: v.literal('SetSecurityGroups'), Version: v.literal('2015-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
