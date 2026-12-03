import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionAttachInternetGatewayRouter = t.router({
  getActionAttachInternetGateway: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        InternetGatewayId: z.string(),
        VpcId: z.string(),
        Action: z.literal('AttachInternetGateway'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAttachInternetGateway: t.procedure
    .input(
      z.object({ Action: z.literal('AttachInternetGateway'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
