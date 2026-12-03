import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteNetworkInterfaceRouter = t.router({
  getActionDeleteNetworkInterface: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        NetworkInterfaceId: z.string(),
        Action: z.literal('DeleteNetworkInterface'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteNetworkInterface: t.procedure
    .input(
      z.object({ Action: z.literal('DeleteNetworkInterface'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
