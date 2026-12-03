import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteCacheSubnetGroup = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteCacheSubnetGroup',
    description:
      '<p>Deletes a cache subnet group.</p> <note> <p>You cannot delete a default cache subnet group or one that is associated with any clusters.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      CacheSubnetGroupName: v.string(),
      Action: v.literal('DeleteCacheSubnetGroup'),
      Version: v.literal('2015-02-02'),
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
  .input(
    v.object({ Action: v.literal('DeleteCacheSubnetGroup'), Version: v.literal('2015-02-02') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
