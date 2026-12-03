import { os } from '@orpc/server'
import { ListTargetsByRuleRequestSchema, ListTargetsByRuleResponseSchema } from '../components'

export const postXAmzTargetAWSEventsListTargetsByRule = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSEvents.ListTargetsByRule',
    description: 'Lists the targets assigned to the specified rule.',
    successDescription: 'Success',
  })
  .input(ListTargetsByRuleRequestSchema)
  .output(ListTargetsByRuleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
