import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionModifyVerifiedAccessInstanceRouter = t.router({
  getActionModifyVerifiedAccessInstance: t.procedure
    .input(
      z.object({
        VerifiedAccessInstanceId: z.string(),
        Description: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        ClientToken: z.string().exactOptional(),
        Action: z.literal('ModifyVerifiedAccessInstance'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVerifiedAccessInstance: t.procedure
    .input(
      z.object({
        Action: z.literal('ModifyVerifiedAccessInstance'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
