import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteSnapshot = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteSnapshot',
    description:
      '<p>Deletes an existing snapshot. When you receive a successful response from this operation, ElastiCache immediately begins deleting the snapshot; you cannot cancel or revert this operation.</p> <note> <p>This operation is valid for Redis only.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      SnapshotName: v.string(),
      Action: v.literal('DeleteSnapshot'),
      Version: v.literal('2015-02-02'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteSnapshot = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteSnapshot',
    description:
      '<p>Deletes an existing snapshot. When you receive a successful response from this operation, ElastiCache immediately begins deleting the snapshot; you cannot cancel or revert this operation.</p> <note> <p>This operation is valid for Redis only.</p> </note>',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('DeleteSnapshot'), Version: v.literal('2015-02-02') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
