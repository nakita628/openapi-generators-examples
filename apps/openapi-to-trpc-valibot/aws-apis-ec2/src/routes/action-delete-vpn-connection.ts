import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteVpnConnectionRouter = t.router({
  getActionDeleteVpnConnection: t.procedure
    .input(
      v.object({
        VpnConnectionId: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DeleteVpnConnection'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteVpnConnection: t.procedure
    .input(v.object({ Action: v.literal('DeleteVpnConnection'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
