import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionGetPasswordDataRouter = t.router({
  getActionGetPasswordData: t.procedure
    .input(
      v.object({
        InstanceId: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('GetPasswordData'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetPasswordData: t.procedure
    .input(v.object({ Action: v.literal('GetPasswordData'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
