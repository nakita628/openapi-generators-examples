import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionResetSnapshotAttributeRouter = t.router({
  getActionResetSnapshotAttribute: t.procedure
    .input(
      v.object({
        Attribute: v.picklist(['productCodes', 'createVolumePermission']),
        SnapshotId: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('ResetSnapshotAttribute'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionResetSnapshotAttribute: t.procedure
    .input(
      v.object({ Action: v.literal('ResetSnapshotAttribute'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
