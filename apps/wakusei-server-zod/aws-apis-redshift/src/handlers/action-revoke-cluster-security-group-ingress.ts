import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionRevokeClusterSecurityGroupIngress = os
  .route({
    method: 'GET',
    path: '/#Action=RevokeClusterSecurityGroupIngress',
    description:
      'Revokes an ingress rule in an Amazon Redshift security group for a previously authorized IP range or Amazon EC2 security group. To add an ingress rule, see <a>AuthorizeClusterSecurityGroupIngress</a>. For information about managing security groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-security-groups.html">Amazon Redshift Cluster Security Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ClusterSecurityGroupName: z.string().max(2147483647),
      CIDRIP: z.string().max(2147483647).exactOptional(),
      EC2SecurityGroupName: z.string().max(2147483647).exactOptional(),
      EC2SecurityGroupOwnerId: z.string().max(2147483647).exactOptional(),
      Action: z.literal('RevokeClusterSecurityGroupIngress'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionRevokeClusterSecurityGroupIngress = os
  .route({
    method: 'POST',
    path: '/#Action=RevokeClusterSecurityGroupIngress',
    description:
      'Revokes an ingress rule in an Amazon Redshift security group for a previously authorized IP range or Amazon EC2 security group. To add an ingress rule, see <a>AuthorizeClusterSecurityGroupIngress</a>. For information about managing security groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-security-groups.html">Amazon Redshift Cluster Security Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('RevokeClusterSecurityGroupIngress'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
