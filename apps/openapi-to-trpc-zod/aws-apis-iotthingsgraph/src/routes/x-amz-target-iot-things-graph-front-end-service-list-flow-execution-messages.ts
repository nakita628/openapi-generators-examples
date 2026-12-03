import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FlowExecutionIdSchema, ListFlowExecutionMessagesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceListFlowExecutionMessagesRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceListFlowExecutionMessages: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        flowExecutionId: z.intersection(
          FlowExecutionIdSchema,
          z.any().meta({ description: 'The ID of the flow execution.' }),
        ),
      }),
    )
    .output(ListFlowExecutionMessagesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
