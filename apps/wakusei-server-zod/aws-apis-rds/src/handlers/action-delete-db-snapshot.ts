import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteDBSnapshot = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteDBSnapshot',
    description:
      '<p>Deletes a DB snapshot. If the snapshot is being copied, the copy operation is terminated.</p> <note> <p>The DB snapshot must be in the <code>available</code> state to be deleted.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DBSnapshotIdentifier: z.string(),
      Action: z.literal('DeleteDBSnapshot'),
      Version: z.literal('2014-10-31'),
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
  .input(z.object({ Action: z.literal('DeleteDBSnapshot'), Version: z.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
