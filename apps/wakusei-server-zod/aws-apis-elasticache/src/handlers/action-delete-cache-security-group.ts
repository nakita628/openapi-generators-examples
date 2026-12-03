import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteCacheSecurityGroup = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteCacheSecurityGroup',
    description:
      '<p>Deletes a cache security group.</p> <note> <p>You cannot delete a cache security group if it is associated with any clusters.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      CacheSecurityGroupName: z.string(),
      Action: z.literal('DeleteCacheSecurityGroup'),
      Version: z.literal('2015-02-02'),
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
    z.object({ Action: z.literal('DeleteCacheSecurityGroup'), Version: z.literal('2015-02-02') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
