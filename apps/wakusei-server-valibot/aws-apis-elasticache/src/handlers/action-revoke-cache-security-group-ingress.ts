import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionRevokeCacheSecurityGroupIngress = os
  .route({
    method: 'GET',
    path: '/#Action=RevokeCacheSecurityGroupIngress',
    description:
      'Revokes ingress from a cache security group. Use this operation to disallow access from an Amazon EC2 security group that had been previously authorized.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      CacheSecurityGroupName: v.string(),
      EC2SecurityGroupName: v.string(),
      EC2SecurityGroupOwnerId: v.string(),
      Action: v.literal('RevokeCacheSecurityGroupIngress'),
      Version: v.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionRevokeCacheSecurityGroupIngress = os
  .route({
    method: 'POST',
    path: '/#Action=RevokeCacheSecurityGroupIngress',
    description:
      'Revokes ingress from a cache security group. Use this operation to disallow access from an Amazon EC2 security group that had been previously authorized.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('RevokeCacheSecurityGroupIngress'),
      Version: v.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
