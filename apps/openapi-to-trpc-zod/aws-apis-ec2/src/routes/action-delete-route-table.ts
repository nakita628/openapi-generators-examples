import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteRouteTableRouter = t.router({
  getActionDeleteRouteTable: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        RouteTableId: z.string(),
        Action: z.literal('DeleteRouteTable'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteRouteTable: t.procedure
    .input(z.object({ Action: z.literal('DeleteRouteTable'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
