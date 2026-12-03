import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FlowExecutionIdSchema, ListFlowExecutionMessagesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceListFlowExecutionMessagesRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceListFlowExecutionMessages: t.procedure
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        flowExecutionId: v.intersect([
          FlowExecutionIdSchema,
          v.pipe(v.any(), v.description('The ID of the flow execution.')),
        ]),
      }),
    )
    .output(ListFlowExecutionMessagesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
