import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionModifyVerifiedAccessGroupPolicyRouter = t.router({
  getActionModifyVerifiedAccessGroupPolicy: t.procedure
    .input(
      z.object({
        VerifiedAccessGroupId: z.string(),
        PolicyEnabled: z.boolean(),
        PolicyDocument: z.string().exactOptional(),
        ClientToken: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('ModifyVerifiedAccessGroupPolicy'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVerifiedAccessGroupPolicy: t.procedure
    .input(
      z.object({
        Action: z.literal('ModifyVerifiedAccessGroupPolicy'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
