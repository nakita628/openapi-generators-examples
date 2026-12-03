import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteDhcpOptionsRouter = t.router({
  getActionDeleteDhcpOptions: t.procedure
    .input(
      z.object({
        DhcpOptionsId: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DeleteDhcpOptions'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteDhcpOptions: t.procedure
    .input(z.object({ Action: z.literal('DeleteDhcpOptions'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
