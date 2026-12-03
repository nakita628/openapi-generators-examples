import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListExecutionsResponseSchema, WorkflowIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceListExecutionsRouter = t.router({
  postXAmzTargetTransferServiceListExecutions: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        WorkflowId: v.intersect([
          WorkflowIdSchema,
          v.pipe(v.any(), v.description('A unique identifier for the workflow.')),
        ]),
      }),
    )
    .output(ListExecutionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
