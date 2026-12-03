import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDetachVolumeRouter = t.router({
  getActionDetachVolume: t.procedure
    .input(
      v.object({
        Device: v.optional(v.string()),
        Force: v.optional(v.boolean()),
        InstanceId: v.optional(v.string()),
        VolumeId: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DetachVolume'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDetachVolume: t.procedure
    .input(v.object({ Action: v.literal('DetachVolume'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
