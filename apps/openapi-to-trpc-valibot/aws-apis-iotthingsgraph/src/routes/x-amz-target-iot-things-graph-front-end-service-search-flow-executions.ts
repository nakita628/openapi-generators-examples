import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  FlowExecutionIdSchema,
  SearchFlowExecutionsResponseSchema,
  TimestampSchema,
  UrnSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetIotThingsGraphFrontEndServiceSearchFlowExecutionsRouter = t.router({
  postXAmzTargetIotThingsGraphFrontEndServiceSearchFlowExecutions: t.procedure
    .input(
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        systemInstanceId: v.intersect([
          UrnSchema,
          v.pipe(v.any(), v.description('The ID of the system instance that contains the flow.')),
        ]),
        flowExecutionId: v.optional(
          v.intersect([
            FlowExecutionIdSchema,
            v.pipe(v.any(), v.description('The ID of a flow execution.')),
          ]),
        ),
        startTime: v.optional(
          v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description('The date and time of the earliest flow execution to return.'),
            ),
          ]),
        ),
        endTime: v.optional(
          v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description('The date and time of the latest flow execution to return.'),
            ),
          ]),
        ),
      }),
    )
    .output(SearchFlowExecutionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
