import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionRevokeClusterSecurityGroupIngress = os
  .route({
    method: 'GET',
    path: '/#Action=RevokeClusterSecurityGroupIngress',
    description:
      'Revokes an ingress rule in an Amazon Redshift security group for a previously authorized IP range or Amazon EC2 security group. To add an ingress rule, see <a>AuthorizeClusterSecurityGroupIngress</a>. For information about managing security groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-security-groups.html">Amazon Redshift Cluster Security Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>. ',
    successDescription: 'Success',
  })
  .input(
    type({
      ClusterSecurityGroupName: type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      'CIDRIP?': type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      'EC2SecurityGroupName?': type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      'EC2SecurityGroupOwnerId?': type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      Action: type("'RevokeClusterSecurityGroupIngress'"),
      Version: type("'2012-12-01'"),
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
    type({ Action: type("'RevokeClusterSecurityGroupIngress'"), Version: type("'2012-12-01'") }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
