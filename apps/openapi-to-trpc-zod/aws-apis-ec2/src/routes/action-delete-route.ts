import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteRouteRouter = t.router({
  getActionDeleteRoute: t.procedure
    .input(
      z.object({
        DestinationCidrBlock: z.string().exactOptional(),
        DestinationIpv6CidrBlock: z.string().exactOptional(),
        DestinationPrefixListId: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        RouteTableId: z.string(),
        Action: z.literal('DeleteRoute'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteRoute: t.procedure
    .input(z.object({ Action: z.literal('DeleteRoute'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
