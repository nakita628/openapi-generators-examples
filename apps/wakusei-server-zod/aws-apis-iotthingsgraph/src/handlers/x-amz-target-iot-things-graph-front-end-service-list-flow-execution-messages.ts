import { os } from '@orpc/server'
import * as z from 'zod'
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
