import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionCreateDefaultVpcRouter = t.router({
  getActionCreateDefaultVpc: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        Action: v.literal('CreateDefaultVpc'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateDefaultVpc: t.procedure
    .input(v.object({ Action: v.literal('CreateDefaultVpc'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
