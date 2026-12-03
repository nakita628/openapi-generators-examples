import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionModifyVerifiedAccessGroupRouter = t.router({
  getActionModifyVerifiedAccessGroup: t.procedure
    .input(
      z.object({
        VerifiedAccessGroupId: z.string(),
        VerifiedAccessInstanceId: z.string().exactOptional(),
        Description: z.string().exactOptional(),
        ClientToken: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('ModifyVerifiedAccessGroup'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVerifiedAccessGroup: t.procedure
    .input(
      z.object({
        Action: z.literal('ModifyVerifiedAccessGroup'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
