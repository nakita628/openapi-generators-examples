import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteClientVpnEndpointRouter = t.router({
  getActionDeleteClientVpnEndpoint: t.procedure
    .input(
      v.object({
        ClientVpnEndpointId: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DeleteClientVpnEndpoint'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteClientVpnEndpoint: t.procedure
    .input(
      v.object({ Action: v.literal('DeleteClientVpnEndpoint'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
