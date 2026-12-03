import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteInternetGatewayRouter = t.router({
  getActionDeleteInternetGateway: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        InternetGatewayId: z.string(),
        Action: z.literal('DeleteInternetGateway'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteInternetGateway: t.procedure
    .input(
      z.object({ Action: z.literal('DeleteInternetGateway'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
