import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteCacheSecurityGroup = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteCacheSecurityGroup',
    description:
      '<p>Deletes a cache security group.</p> <note> <p>You cannot delete a cache security group if it is associated with any clusters.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    type({
      CacheSecurityGroupName: type('string'),
      Action: type("'DeleteCacheSecurityGroup'"),
      Version: type("'2015-02-02'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteCacheSecurityGroup = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteCacheSecurityGroup',
    description:
      '<p>Deletes a cache security group.</p> <note> <p>You cannot delete a cache security group if it is associated with any clusters.</p> </note>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteCacheSecurityGroup'"), Version: type("'2015-02-02'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
