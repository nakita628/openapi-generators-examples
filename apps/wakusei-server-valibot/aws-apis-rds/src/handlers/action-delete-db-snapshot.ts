import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteDBSnapshot = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteDBSnapshot',
    description:
      '<p>Deletes a DB snapshot. If the snapshot is being copied, the copy operation is terminated.</p> <note> <p>The DB snapshot must be in the <code>available</code> state to be deleted.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DBSnapshotIdentifier: v.string(),
      Action: v.literal('DeleteDBSnapshot'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteDBSnapshot = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteDBSnapshot',
    description:
      '<p>Deletes a DB snapshot. If the snapshot is being copied, the copy operation is terminated.</p> <note> <p>The DB snapshot must be in the <code>available</code> state to be deleted.</p> </note>',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('DeleteDBSnapshot'), Version: v.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
