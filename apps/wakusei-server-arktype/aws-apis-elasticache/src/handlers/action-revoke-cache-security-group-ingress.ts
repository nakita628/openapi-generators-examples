import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionRevokeCacheSecurityGroupIngress = os
  .route({
    method: 'GET',
    path: '/#Action=RevokeCacheSecurityGroupIngress',
    description:
      'Revokes ingress from a cache security group. Use this operation to disallow access from an Amazon EC2 security group that had been previously authorized.',
    successDescription: 'Success',
  })
  .input(
    type({
      CacheSecurityGroupName: type('string'),
      EC2SecurityGroupName: type('string'),
      EC2SecurityGroupOwnerId: type('string'),
      Action: type("'RevokeCacheSecurityGroupIngress'"),
      Version: type("'2015-02-02'"),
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
  .input(type({ Action: type("'RevokeCacheSecurityGroupIngress'"), Version: type("'2015-02-02'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
