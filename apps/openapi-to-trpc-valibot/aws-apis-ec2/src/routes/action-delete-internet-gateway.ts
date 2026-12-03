import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteInternetGatewayRouter = t.router({
  getActionDeleteInternetGateway: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        InternetGatewayId: v.string(),
        Action: v.literal('DeleteInternetGateway'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteInternetGateway: t.procedure
    .input(
      v.object({ Action: v.literal('DeleteInternetGateway'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
