import { os } from '@orpc/server'
import * as z from 'zod'
import {
  FlowExecutionIdSchema,
  SearchFlowExecutionsResponseSchema,
  TimestampSchema,
  UrnSchema,
} from '../components'

export const postXAmzTargetIotThingsGraphFrontEndServiceSearchFlowExecutions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=IotThingsGraphFrontEndService.SearchFlowExecutions',
    description: 'Searches for AWS IoT Things Graph workflow execution instances.',
    deprecated: true,
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
