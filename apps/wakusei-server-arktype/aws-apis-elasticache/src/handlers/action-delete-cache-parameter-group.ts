import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteCacheParameterGroup = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteCacheParameterGroup',
    description:
      'Deletes the specified cache parameter group. You cannot delete a cache parameter group if it is associated with any cache clusters. You cannot delete the default cache parameter groups in your account.',
    successDescription: 'Success',
  })
  .input(
    type({
      CacheParameterGroupName: type('string'),
      Action: type("'DeleteCacheParameterGroup'"),
      Version: type("'2015-02-02'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteCacheParameterGroup = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteCacheParameterGroup',
    description:
      'Deletes the specified cache parameter group. You cannot delete a cache parameter group if it is associated with any cache clusters. You cannot delete the default cache parameter groups in your account.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteCacheParameterGroup'"), Version: type("'2015-02-02'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
