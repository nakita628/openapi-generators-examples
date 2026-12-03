import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteNetworkAclRouter = t.router({
  getActionDeleteNetworkAcl: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        NetworkAclId: z.string(),
        Action: z.literal('DeleteNetworkAcl'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteNetworkAcl: t.procedure
    .input(z.object({ Action: z.literal('DeleteNetworkAcl'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
