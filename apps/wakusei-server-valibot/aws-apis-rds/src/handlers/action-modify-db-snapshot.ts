import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionModifyDBSnapshot = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyDBSnapshot',
    description:
      "<p>Updates a manual DB snapshot with a new engine version. The snapshot can be encrypted or unencrypted, but not shared or public. </p> <p>Amazon RDS supports upgrading DB snapshots for MySQL, PostgreSQL, and Oracle. This command doesn't apply to RDS Custom.</p>",
    successDescription: 'Success',
  })
  .input(
    v.object({
      DBSnapshotIdentifier: v.string(),
      EngineVersion: v.optional(v.string()),
      OptionGroupName: v.optional(v.string()),
      Action: v.literal('ModifyDBSnapshot'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyDBSnapshot = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyDBSnapshot',
    description:
      "<p>Updates a manual DB snapshot with a new engine version. The snapshot can be encrypted or unencrypted, but not shared or public. </p> <p>Amazon RDS supports upgrading DB snapshots for MySQL, PostgreSQL, and Oracle. This command doesn't apply to RDS Custom.</p>",
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('ModifyDBSnapshot'), Version: v.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
