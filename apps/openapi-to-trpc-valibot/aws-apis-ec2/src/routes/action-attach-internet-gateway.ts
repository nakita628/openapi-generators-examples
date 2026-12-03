import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionAttachInternetGatewayRouter = t.router({
  getActionAttachInternetGateway: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        InternetGatewayId: v.string(),
        VpcId: v.string(),
        Action: v.literal('AttachInternetGateway'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAttachInternetGateway: t.procedure
    .input(
      v.object({ Action: v.literal('AttachInternetGateway'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
