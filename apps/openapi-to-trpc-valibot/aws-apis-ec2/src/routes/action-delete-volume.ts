import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteVolumeRouter = t.router({
  getActionDeleteVolume: t.procedure
    .input(
      v.object({
        VolumeId: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DeleteVolume'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteVolume: t.procedure
    .input(v.object({ Action: v.literal('DeleteVolume'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
