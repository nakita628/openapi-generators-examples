import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListWorkflowsResponseSchema } from '../components'

export const postXAmzTargetAWSGlueListWorkflows = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.ListWorkflows',
    description: 'Lists names of workflows created in the account.',
    successDescription: 'Success',
  })
  .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
  .output(ListWorkflowsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
