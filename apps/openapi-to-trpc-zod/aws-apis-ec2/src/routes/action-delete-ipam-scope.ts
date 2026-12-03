import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteIpamScopeRouter = t.router({
  getActionDeleteIpamScope: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        IpamScopeId: z.string(),
        Action: z.literal('DeleteIpamScope'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteIpamScope: t.procedure
    .input(z.object({ Action: z.literal('DeleteIpamScope'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
