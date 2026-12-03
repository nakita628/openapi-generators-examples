import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OperationResultFilterSchema } from '../components'

const t = initTRPC.create()

export const ActionListStackSetOperationResultsRouter = t.router({
  getActionListStackSetOperationResults: t.procedure
    .input(
      z.object({
        StackSetName: z.string(),
        OperationId: z
          .string()
          .regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
          .min(1)
          .max(128),
        NextToken: z.string().min(1).max(1024).exactOptional(),
        MaxResults: z.int().min(1).max(100).exactOptional(),
        CallAs: z.enum(['SELF', 'DELEGATED_ADMIN']).exactOptional(),
        Filters: z.array(OperationResultFilterSchema).max(1).exactOptional(),
        Action: z.literal('ListStackSetOperationResults'),
        Version: z.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListStackSetOperationResults: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('ListStackSetOperationResults'),
        Version: z.literal('2010-05-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
