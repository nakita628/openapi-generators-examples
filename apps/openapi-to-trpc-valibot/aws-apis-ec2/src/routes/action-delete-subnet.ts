import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteSubnetRouter = t.router({
  getActionDeleteSubnet: t.procedure
    .input(
      v.object({
        SubnetId: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DeleteSubnet'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteSubnet: t.procedure
    .input(v.object({ Action: v.literal('DeleteSubnet'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
