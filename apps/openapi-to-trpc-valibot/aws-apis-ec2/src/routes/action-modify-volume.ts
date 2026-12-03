import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionModifyVolumeRouter = t.router({
  getActionModifyVolume: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        VolumeId: v.string(),
        Size: v.optional(v.pipe(v.number(), v.integer())),
        VolumeType: v.optional(v.picklist(['standard', 'io1', 'io2', 'gp2', 'sc1', 'st1', 'gp3'])),
        Iops: v.optional(v.pipe(v.number(), v.integer())),
        Throughput: v.optional(v.pipe(v.number(), v.integer())),
        MultiAttachEnabled: v.optional(v.boolean()),
        Action: v.literal('ModifyVolume'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVolume: t.procedure
    .input(v.object({ Action: v.literal('ModifyVolume'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
