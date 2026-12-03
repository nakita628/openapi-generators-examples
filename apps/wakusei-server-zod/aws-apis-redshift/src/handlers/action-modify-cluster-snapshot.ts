import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionModifyClusterSnapshot = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyClusterSnapshot',
    description:
      '<p>Modifies the settings for a snapshot.</p> <p>This exanmple modifies the manual retention period setting for a cluster snapshot.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      SnapshotIdentifier: z.string().max(2147483647),
      ManualSnapshotRetentionPeriod: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      Force: z.stringbool().exactOptional(),
      Action: z.literal('ModifyClusterSnapshot'),
      Version: z.literal('2012-12-01'),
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
  .input(z.object({ Action: z.literal('ModifyClusterSnapshot'), Version: z.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
