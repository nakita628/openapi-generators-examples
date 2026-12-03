import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteNetworkInterfaceRouter = t.router({
  getActionDeleteNetworkInterface: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        NetworkInterfaceId: v.string(),
        Action: v.literal('DeleteNetworkInterface'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteNetworkInterface: t.procedure
    .input(
      v.object({ Action: v.literal('DeleteNetworkInterface'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
