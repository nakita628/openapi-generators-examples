import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteCoipCidrRouter = t.router({
  getActionDeleteCoipCidr: t.procedure
    .input(
      v.object({
        Cidr: v.string(),
        CoipPoolId: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DeleteCoipCidr'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteCoipCidr: t.procedure
    .input(v.object({ Action: v.literal('DeleteCoipCidr'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
