import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionAuthorizeCacheSecurityGroupIngress = os
  .route({
    method: 'GET',
    path: '/#Action=AuthorizeCacheSecurityGroupIngress',
    description:
      '<p>Allows network ingress to a cache security group. Applications using ElastiCache must be running on Amazon EC2, and Amazon EC2 security groups are used as the authorization mechanism.</p> <note> <p>You cannot authorize ingress from an Amazon EC2 security group in one region to an ElastiCache cluster in another region.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      CacheSecurityGroupName: v.string(),
      EC2SecurityGroupName: v.string(),
      EC2SecurityGroupOwnerId: v.string(),
      Action: v.literal('AuthorizeCacheSecurityGroupIngress'),
      Version: v.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionAuthorizeCacheSecurityGroupIngress = os
  .route({
    method: 'POST',
    path: '/#Action=AuthorizeCacheSecurityGroupIngress',
    description:
      '<p>Allows network ingress to a cache security group. Applications using ElastiCache must be running on Amazon EC2, and Amazon EC2 security groups are used as the authorization mechanism.</p> <note> <p>You cannot authorize ingress from an Amazon EC2 security group in one region to an ElastiCache cluster in another region.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('AuthorizeCacheSecurityGroupIngress'),
      Version: v.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
