import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionResetFpgaImageAttributeRouter = t.router({
  getActionResetFpgaImageAttribute: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        FpgaImageId: v.string(),
        Attribute: v.optional(v.literal('loadPermission')),
        Action: v.literal('ResetFpgaImageAttribute'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionResetFpgaImageAttribute: t.procedure
    .input(
      v.object({ Action: v.literal('ResetFpgaImageAttribute'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
