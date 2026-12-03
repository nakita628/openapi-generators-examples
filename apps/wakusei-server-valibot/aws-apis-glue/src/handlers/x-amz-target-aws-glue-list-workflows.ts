import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListWorkflowsResponseSchema } from '../components'

export const postXAmzTargetAWSGlueListWorkflows = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.ListWorkflows',
    description: 'Lists names of workflows created in the account.',
    successDescription: 'Success',
  })
  .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
  .output(ListWorkflowsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
