import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      systemInstanceId: type(UrnSchema).and(
        type('unknown').describe('The ID of the system instance that contains the flow.'),
      ),
      'flowExecutionId?': type(FlowExecutionIdSchema).and(
        type('unknown').describe('The ID of a flow execution.'),
      ),
      'startTime?': type(TimestampSchema).and(
        type('unknown').describe('The date and time of the earliest flow execution to return.'),
      ),
      'endTime?': type(TimestampSchema).and(
        type('unknown').describe('The date and time of the latest flow execution to return.'),
      ),
    }),
  )
  .output(SearchFlowExecutionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
