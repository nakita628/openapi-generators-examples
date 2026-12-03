import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteKeyPairRouter = t.router({
  getActionDeleteKeyPair: t.procedure
    .input(
      v.object({
        KeyName: v.optional(v.string()),
        KeyPairId: v.optional(v.string()),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DeleteKeyPair'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteKeyPair: t.procedure
    .input(v.object({ Action: v.literal('DeleteKeyPair'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
