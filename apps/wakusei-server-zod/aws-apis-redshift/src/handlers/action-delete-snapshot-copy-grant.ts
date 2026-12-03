import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteSnapshotCopyGrant = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteSnapshotCopyGrant',
    description: 'Deletes the specified snapshot copy grant.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      SnapshotCopyGrantName: z.string().max(2147483647),
      Action: z.literal('DeleteSnapshotCopyGrant'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteSnapshotCopyGrant = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteSnapshotCopyGrant',
    description: 'Deletes the specified snapshot copy grant.',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('DeleteSnapshotCopyGrant'), Version: z.literal('2012-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
