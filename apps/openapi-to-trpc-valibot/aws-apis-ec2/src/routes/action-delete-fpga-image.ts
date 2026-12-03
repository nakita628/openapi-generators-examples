import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteFpgaImageRouter = t.router({
  getActionDeleteFpgaImage: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        FpgaImageId: v.string(),
        Action: v.literal('DeleteFpgaImage'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteFpgaImage: t.procedure
    .input(v.object({ Action: v.literal('DeleteFpgaImage'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
