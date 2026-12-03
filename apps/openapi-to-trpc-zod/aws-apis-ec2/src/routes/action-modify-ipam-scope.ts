import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionModifyIpamScopeRouter = t.router({
  getActionModifyIpamScope: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        IpamScopeId: z.string(),
        Description: z.string().exactOptional(),
        Action: z.literal('ModifyIpamScope'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyIpamScope: t.procedure
    .input(z.object({ Action: z.literal('ModifyIpamScope'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
