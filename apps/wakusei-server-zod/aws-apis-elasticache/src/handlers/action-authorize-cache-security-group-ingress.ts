import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionAuthorizeCacheSecurityGroupIngress = os
  .route({
    method: 'GET',
    path: '/#Action=AuthorizeCacheSecurityGroupIngress',
    description:
      '<p>Allows network ingress to a cache security group. Applications using ElastiCache must be running on Amazon EC2, and Amazon EC2 security groups are used as the authorization mechanism.</p> <note> <p>You cannot authorize ingress from an Amazon EC2 security group in one region to an ElastiCache cluster in another region.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      CacheSecurityGroupName: z.string(),
      EC2SecurityGroupName: z.string(),
      EC2SecurityGroupOwnerId: z.string(),
      Action: z.literal('AuthorizeCacheSecurityGroupIngress'),
      Version: z.literal('2015-02-02'),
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
    z.object({
      Action: z.literal('AuthorizeCacheSecurityGroupIngress'),
      Version: z.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
