import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionCreateClientVpnRouteRouter = t.router({
  getActionCreateClientVpnRoute: t.procedure
    .input(
      z.object({
        ClientVpnEndpointId: z.string(),
        DestinationCidrBlock: z.string(),
        TargetVpcSubnetId: z.string(),
        Description: z.string().exactOptional(),
        ClientToken: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('CreateClientVpnRoute'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateClientVpnRoute: t.procedure
    .input(
      z.object({ Action: z.literal('CreateClientVpnRoute'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
