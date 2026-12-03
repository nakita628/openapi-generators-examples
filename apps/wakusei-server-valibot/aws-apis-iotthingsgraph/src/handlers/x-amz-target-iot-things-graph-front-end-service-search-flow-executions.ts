import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
