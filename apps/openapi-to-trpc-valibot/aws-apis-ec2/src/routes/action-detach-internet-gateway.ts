import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDetachInternetGatewayRouter = t.router({
  getActionDetachInternetGateway: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        InternetGatewayId: v.string(),
        VpcId: v.string(),
        Action: v.literal('DetachInternetGateway'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDetachInternetGateway: t.procedure
    .input(
      v.object({ Action: v.literal('DetachInternetGateway'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
