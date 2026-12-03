import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionAssociateDhcpOptionsRouter = t.router({
  getActionAssociateDhcpOptions: t.procedure
    .input(
      z.object({
        DhcpOptionsId: z.string(),
        VpcId: z.string(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('AssociateDhcpOptions'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAssociateDhcpOptions: t.procedure
    .input(
      z.object({ Action: z.literal('AssociateDhcpOptions'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
