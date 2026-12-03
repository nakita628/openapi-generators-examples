import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionRevokeClusterSecurityGroupIngress = os
  .route({
    method: 'GET',
    path: '/#Action=RevokeClusterSecurityGroupIngress',
    description:
      'Revokes an ingress rule in an Amazon Redshift security group for a previously authorized IP range or Amazon EC2 security group. To add an ingress rule, see <a>AuthorizeClusterSecurityGroupIngress</a>. For information about managing security groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-security-groups.html">Amazon Redshift Cluster Security Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ClusterSecurityGroupName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      CIDRIP: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      EC2SecurityGroupName: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      EC2SecurityGroupOwnerId: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      Action: v.literal('RevokeClusterSecurityGroupIngress'),
      Version: v.literal('2012-12-01'),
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
    v.object({
      Action: v.literal('RevokeClusterSecurityGroupIngress'),
      Version: v.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
