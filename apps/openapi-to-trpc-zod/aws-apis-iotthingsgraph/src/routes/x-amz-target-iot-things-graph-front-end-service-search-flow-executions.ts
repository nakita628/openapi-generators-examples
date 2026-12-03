import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        systemInstanceId: z.intersection(
          UrnSchema,
          z.any().meta({ description: 'The ID of the system instance that contains the flow.' }),
        ),
        flowExecutionId: z
          .intersection(
            FlowExecutionIdSchema,
            z.any().meta({ description: 'The ID of a flow execution.' }),
          )
          .exactOptional(),
        startTime: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({ description: 'The date and time of the earliest flow execution to return.' }),
          )
          .exactOptional(),
        endTime: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({ description: 'The date and time of the latest flow execution to return.' }),
          )
          .exactOptional(),
      }),
    )
    .output(SearchFlowExecutionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
