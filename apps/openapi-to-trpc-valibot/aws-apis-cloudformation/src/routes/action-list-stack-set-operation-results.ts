import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { OperationResultFilterSchema } from '../components'

const t = initTRPC.create()

export const ActionListStackSetOperationResultsRouter = t.router({
  getActionListStackSetOperationResults: t.procedure
    .input(
      v.object({
        StackSetName: v.string(),
        OperationId: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        CallAs: v.optional(v.picklist(['SELF', 'DELEGATED_ADMIN'])),
        Filters: v.optional(v.pipe(v.array(OperationResultFilterSchema), v.maxLength(1))),
        Action: v.literal('ListStackSetOperationResults'),
        Version: v.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListStackSetOperationResults: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        Action: v.literal('ListStackSetOperationResults'),
        Version: v.literal('2010-05-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
