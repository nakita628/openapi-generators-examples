import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionEnableVolumeIORouter = t.router({
  getActionEnableVolumeIO: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        VolumeId: v.string(),
        Action: v.literal('EnableVolumeIO'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionEnableVolumeIO: t.procedure
    .input(v.object({ Action: v.literal('EnableVolumeIO'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
