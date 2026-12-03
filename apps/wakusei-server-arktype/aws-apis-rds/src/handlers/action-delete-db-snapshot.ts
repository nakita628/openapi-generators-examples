import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteDBSnapshot = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteDBSnapshot',
    description:
      '<p>Deletes a DB snapshot. If the snapshot is being copied, the copy operation is terminated.</p> <note> <p>The DB snapshot must be in the <code>available</code> state to be deleted.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    type({
      DBSnapshotIdentifier: type('string'),
      Action: type("'DeleteDBSnapshot'"),
      Version: type("'2014-10-31'"),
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
  .input(type({ Action: type("'DeleteDBSnapshot'"), Version: type("'2014-10-31'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
