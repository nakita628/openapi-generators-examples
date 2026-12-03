import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionListStackResourcesRouter = t.router({
  getActionListStackResources: t.procedure
    .input(
      z.object({
        StackName: z.string(),
        NextToken: z.string().min(1).max(1024).exactOptional(),
        Action: z.literal('ListStackResources'),
        Version: z.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListStackResources: t.procedure
    .input(
      z.object({
        NextToken: z.string().exactOptional(),
        Action: z.literal('ListStackResources'),
        Version: z.literal('2010-05-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
