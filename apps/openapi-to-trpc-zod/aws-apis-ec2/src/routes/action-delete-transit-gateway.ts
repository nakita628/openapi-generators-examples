import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteTransitGatewayRouter = t.router({
  getActionDeleteTransitGateway: t.procedure
    .input(
      z.object({
        TransitGatewayId: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DeleteTransitGateway'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteTransitGateway: t.procedure
    .input(
      z.object({ Action: z.literal('DeleteTransitGateway'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
