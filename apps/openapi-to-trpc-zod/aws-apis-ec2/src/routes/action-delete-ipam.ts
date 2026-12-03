import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteIpamRouter = t.router({
  getActionDeleteIpam: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        IpamId: z.string(),
        Cascade: z.boolean().exactOptional(),
        Action: z.literal('DeleteIpam'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteIpam: t.procedure
    .input(z.object({ Action: z.literal('DeleteIpam'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
