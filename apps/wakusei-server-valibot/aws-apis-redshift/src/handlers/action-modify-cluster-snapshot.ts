import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionModifyClusterSnapshot = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyClusterSnapshot',
    description:
      '<p>Modifies the settings for a snapshot.</p> <p>This exanmple modifies the manual retention period setting for a cluster snapshot.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      SnapshotIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      ManualSnapshotRetentionPeriod: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      Force: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('ModifyClusterSnapshot'),
      Version: v.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyClusterSnapshot = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyClusterSnapshot',
    description:
      '<p>Modifies the settings for a snapshot.</p> <p>This exanmple modifies the manual retention period setting for a cluster snapshot.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('ModifyClusterSnapshot'), Version: v.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
