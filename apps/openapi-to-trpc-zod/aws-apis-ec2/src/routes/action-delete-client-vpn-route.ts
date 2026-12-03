import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteClientVpnRouteRouter = t.router({
  getActionDeleteClientVpnRoute: t.procedure
    .input(
      z.object({
        ClientVpnEndpointId: z.string(),
        TargetVpcSubnetId: z.string().exactOptional(),
        DestinationCidrBlock: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DeleteClientVpnRoute'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteClientVpnRoute: t.procedure
    .input(
      z.object({ Action: z.literal('DeleteClientVpnRoute'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
