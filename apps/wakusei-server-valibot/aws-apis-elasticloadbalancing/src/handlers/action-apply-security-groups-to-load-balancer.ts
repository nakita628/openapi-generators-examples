import { os } from '@orpc/server'
import * as v from 'valibot'
import { SecurityGroupIdSchema } from '../components'

export const getActionApplySecurityGroupsToLoadBalancer = os
  .route({
    method: 'GET',
    path: '/#Action=ApplySecurityGroupsToLoadBalancer',
    description:
      '<p>Associates one or more security groups with your load balancer in a virtual private cloud (VPC). The specified security groups override the previously associated security groups.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-security-groups.html#elb-vpc-security-groups">Security Groups for Load Balancers in a VPC</a> in the <i>Classic Load Balancers Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      LoadBalancerName: v.string(),
      SecurityGroups: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(SecurityGroupIdSchema),
      ),
      Action: v.literal('ApplySecurityGroupsToLoadBalancer'),
      Version: v.literal('2012-06-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionApplySecurityGroupsToLoadBalancer = os
  .route({
    method: 'POST',
    path: '/#Action=ApplySecurityGroupsToLoadBalancer',
    description:
      '<p>Associates one or more security groups with your load balancer in a virtual private cloud (VPC). The specified security groups override the previously associated security groups.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-security-groups.html#elb-vpc-security-groups">Security Groups for Load Balancers in a VPC</a> in the <i>Classic Load Balancers Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('ApplySecurityGroupsToLoadBalancer'),
      Version: v.literal('2012-06-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
