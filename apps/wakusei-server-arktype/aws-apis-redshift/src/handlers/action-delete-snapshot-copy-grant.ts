import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteSnapshotCopyGrant = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteSnapshotCopyGrant',
    description: 'Deletes the specified snapshot copy grant.',
    successDescription: 'Success',
  })
  .input(
    type({
      SnapshotCopyGrantName: type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      Action: type("'DeleteSnapshotCopyGrant'"),
      Version: type("'2012-12-01'"),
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
  .input(type({ Action: type("'DeleteSnapshotCopyGrant'"), Version: type("'2012-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
