import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteSnapshotCopyGrant = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteSnapshotCopyGrant',
    description: 'Deletes the specified snapshot copy grant.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      SnapshotCopyGrantName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      Action: v.literal('DeleteSnapshotCopyGrant'),
      Version: v.literal('2012-12-01'),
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
    v.object({ Action: v.literal('DeleteSnapshotCopyGrant'), Version: v.literal('2012-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
