import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionListStackSetOperationsRouter = t.router({
  getActionListStackSetOperations: t.procedure
    .input(
      z.object({
        StackSetName: z.string(),
        NextToken: z.string().min(1).max(1024).exactOptional(),
        MaxResults: z.int().min(1).max(100).exactOptional(),
        CallAs: z.enum(['SELF', 'DELEGATED_ADMIN']).exactOptional(),
        Action: z.literal('ListStackSetOperations'),
        Version: z.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListStackSetOperations: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('ListStackSetOperations'),
        Version: z.literal('2010-05-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
