import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteClientVpnEndpointRouter = t.router({
  getActionDeleteClientVpnEndpoint: t.procedure
    .input(
      z.object({
        ClientVpnEndpointId: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DeleteClientVpnEndpoint'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteClientVpnEndpoint: t.procedure
    .input(
      z.object({ Action: z.literal('DeleteClientVpnEndpoint'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
