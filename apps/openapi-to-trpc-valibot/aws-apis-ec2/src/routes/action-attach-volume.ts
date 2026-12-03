import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionAttachVolumeRouter = t.router({
  getActionAttachVolume: t.procedure
    .input(
      v.object({
        Device: v.string(),
        InstanceId: v.string(),
        VolumeId: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('AttachVolume'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAttachVolume: t.procedure
    .input(v.object({ Action: v.literal('AttachVolume'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
