import { os } from '@orpc/server'
import * as v from 'valibot'
import { FlowExecutionIdSchema, ListFlowExecutionMessagesResponseSchema } from '../components'

export const postXAmzTargetIotThingsGraphFrontEndServiceListFlowExecutionMessages = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=IotThingsGraphFrontEndService.ListFlowExecutionMessages',
    description:
      'Returns a list of objects that contain information about events in a flow execution.',
    deprecated: true,
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
