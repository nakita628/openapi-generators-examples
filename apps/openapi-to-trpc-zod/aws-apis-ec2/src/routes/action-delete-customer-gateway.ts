import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteCustomerGatewayRouter = t.router({
  getActionDeleteCustomerGateway: t.procedure
    .input(
      z.object({
        CustomerGatewayId: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DeleteCustomerGateway'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteCustomerGateway: t.procedure
    .input(
      z.object({ Action: z.literal('DeleteCustomerGateway'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
