import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDetachInternetGatewayRouter = t.router({
  getActionDetachInternetGateway: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        InternetGatewayId: z.string(),
        VpcId: z.string(),
        Action: z.literal('DetachInternetGateway'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDetachInternetGateway: t.procedure
    .input(
      z.object({ Action: z.literal('DetachInternetGateway'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
