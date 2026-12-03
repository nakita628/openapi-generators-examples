import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteEgressOnlyInternetGatewayRouter = t.router({
  getActionDeleteEgressOnlyInternetGateway: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        EgressOnlyInternetGatewayId: v.string(),
        Action: v.literal('DeleteEgressOnlyInternetGateway'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteEgressOnlyInternetGateway: t.procedure
    .input(
      v.object({
        Action: v.literal('DeleteEgressOnlyInternetGateway'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
