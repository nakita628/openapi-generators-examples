import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteEgressOnlyInternetGatewayRouter = t.router({
  getActionDeleteEgressOnlyInternetGateway: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        EgressOnlyInternetGatewayId: z.string(),
        Action: z.literal('DeleteEgressOnlyInternetGateway'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteEgressOnlyInternetGateway: t.procedure
    .input(
      z.object({
        Action: z.literal('DeleteEgressOnlyInternetGateway'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
