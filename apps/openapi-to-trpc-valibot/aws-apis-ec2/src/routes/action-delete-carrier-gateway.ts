import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteCarrierGatewayRouter = t.router({
  getActionDeleteCarrierGateway: t.procedure
    .input(
      v.object({
        CarrierGatewayId: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DeleteCarrierGateway'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteCarrierGateway: t.procedure
    .input(
      v.object({ Action: v.literal('DeleteCarrierGateway'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
