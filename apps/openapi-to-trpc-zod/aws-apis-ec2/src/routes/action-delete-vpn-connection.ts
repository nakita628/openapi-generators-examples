import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteVpnConnectionRouter = t.router({
  getActionDeleteVpnConnection: t.procedure
    .input(
      z.object({
        VpnConnectionId: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DeleteVpnConnection'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteVpnConnection: t.procedure
    .input(z.object({ Action: z.literal('DeleteVpnConnection'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
