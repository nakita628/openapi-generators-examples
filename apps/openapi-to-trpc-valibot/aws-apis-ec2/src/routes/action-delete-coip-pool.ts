import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteCoipPoolRouter = t.router({
  getActionDeleteCoipPool: t.procedure
    .input(
      v.object({
        CoipPoolId: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DeleteCoipPool'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteCoipPool: t.procedure
    .input(v.object({ Action: v.literal('DeleteCoipPool'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
