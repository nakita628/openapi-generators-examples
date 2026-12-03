import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteVpcRouter = t.router({
  getActionDeleteVpc: t.procedure
    .input(
      v.object({
        VpcId: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DeleteVpc'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteVpc: t.procedure
    .input(v.object({ Action: v.literal('DeleteVpc'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
