import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteCacheSecurityGroup = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteCacheSecurityGroup',
    description:
      '<p>Deletes a cache security group.</p> <note> <p>You cannot delete a cache security group if it is associated with any clusters.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      CacheSecurityGroupName: v.string(),
      Action: v.literal('DeleteCacheSecurityGroup'),
      Version: v.literal('2015-02-02'),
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
  .input(
    v.object({ Action: v.literal('DeleteCacheSecurityGroup'), Version: v.literal('2015-02-02') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
