import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteNatGatewayRouter = t.router({
  getActionDeleteNatGateway: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        NatGatewayId: z.string(),
        Action: z.literal('DeleteNatGateway'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteNatGateway: t.procedure
    .input(z.object({ Action: z.literal('DeleteNatGateway'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
