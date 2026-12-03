import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionConfirmProductInstanceRouter = t.router({
  getActionConfirmProductInstance: t.procedure
    .input(
      v.object({
        InstanceId: v.string(),
        ProductCode: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('ConfirmProductInstance'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionConfirmProductInstance: t.procedure
    .input(
      v.object({ Action: v.literal('ConfirmProductInstance'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
