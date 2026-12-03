import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteVerifiedAccessGroupRouter = t.router({
  getActionDeleteVerifiedAccessGroup: t.procedure
    .input(
      z.object({
        VerifiedAccessGroupId: z.string(),
        ClientToken: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        Action: z.literal('DeleteVerifiedAccessGroup'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteVerifiedAccessGroup: t.procedure
    .input(
      z.object({
        Action: z.literal('DeleteVerifiedAccessGroup'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
