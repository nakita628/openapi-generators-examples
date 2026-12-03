import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteNetworkAclEntryRouter = t.router({
  getActionDeleteNetworkAclEntry: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        Egress: z.boolean(),
        NetworkAclId: z.string(),
        RuleNumber: z.int(),
        Action: z.literal('DeleteNetworkAclEntry'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteNetworkAclEntry: t.procedure
    .input(
      z.object({ Action: z.literal('DeleteNetworkAclEntry'), Version: z.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
