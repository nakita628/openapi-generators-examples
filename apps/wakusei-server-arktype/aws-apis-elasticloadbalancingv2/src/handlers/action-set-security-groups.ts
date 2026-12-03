import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      LoadBalancerArn: type('string'),
      SecurityGroups: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(SecurityGroupIdSchema).array(),
      ),
      Action: type("'SetSecurityGroups'"),
      Version: type("'2015-12-01'"),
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
  .input(type({ Action: type("'SetSecurityGroups'"), Version: type("'2015-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
