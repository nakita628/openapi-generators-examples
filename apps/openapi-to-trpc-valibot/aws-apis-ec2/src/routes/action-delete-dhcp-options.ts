import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteDhcpOptionsRouter = t.router({
  getActionDeleteDhcpOptions: t.procedure
    .input(
      v.object({
        DhcpOptionsId: v.string(),
        DryRun: v.optional(v.boolean()),
        Action: v.literal('DeleteDhcpOptions'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteDhcpOptions: t.procedure
    .input(v.object({ Action: v.literal('DeleteDhcpOptions'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
