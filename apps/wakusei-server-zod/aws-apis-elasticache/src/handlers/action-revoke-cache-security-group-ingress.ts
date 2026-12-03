import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionRevokeCacheSecurityGroupIngress = os
  .route({
    method: 'GET',
    path: '/#Action=RevokeCacheSecurityGroupIngress',
    description:
      'Revokes ingress from a cache security group. Use this operation to disallow access from an Amazon EC2 security group that had been previously authorized.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      CacheSecurityGroupName: z.string(),
      EC2SecurityGroupName: z.string(),
      EC2SecurityGroupOwnerId: z.string(),
      Action: z.literal('RevokeCacheSecurityGroupIngress'),
      Version: z.literal('2015-02-02'),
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
    z.object({
      Action: z.literal('RevokeCacheSecurityGroupIngress'),
      Version: z.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
