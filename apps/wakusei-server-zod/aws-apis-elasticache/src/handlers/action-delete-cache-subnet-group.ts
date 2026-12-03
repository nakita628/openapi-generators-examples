import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteCacheSubnetGroup = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteCacheSubnetGroup',
    description:
      '<p>Deletes a cache subnet group.</p> <note> <p>You cannot delete a default cache subnet group or one that is associated with any clusters.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      CacheSubnetGroupName: z.string(),
      Action: z.literal('DeleteCacheSubnetGroup'),
      Version: z.literal('2015-02-02'),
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
    z.object({ Action: z.literal('DeleteCacheSubnetGroup'), Version: z.literal('2015-02-02') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
