import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteCustomerGatewayRouter = t.router({
  getActionDeleteCustomerGateway: t.procedure
    .input(
      v.object({
        CustomerGatewayId: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DeleteCustomerGateway'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteCustomerGateway: t.procedure
    .input(
      v.object({ Action: v.literal('DeleteCustomerGateway'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
