import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteCacheSubnetGroup = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteCacheSubnetGroup',
    description:
      '<p>Deletes a cache subnet group.</p> <note> <p>You cannot delete a default cache subnet group or one that is associated with any clusters.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    type({
      CacheSubnetGroupName: type('string'),
      Action: type("'DeleteCacheSubnetGroup'"),
      Version: type("'2015-02-02'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteCacheSubnetGroup = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteCacheSubnetGroup',
    description:
      '<p>Deletes a cache subnet group.</p> <note> <p>You cannot delete a default cache subnet group or one that is associated with any clusters.</p> </note>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteCacheSubnetGroup'"), Version: type("'2015-02-02'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
