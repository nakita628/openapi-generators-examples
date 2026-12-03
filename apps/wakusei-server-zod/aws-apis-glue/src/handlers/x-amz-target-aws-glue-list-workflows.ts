import { os } from '@orpc/server'
import * as z from 'zod'
import { ListWorkflowsResponseSchema } from '../components'

export const postXAmzTargetAWSGlueListWorkflows = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.ListWorkflows',
    description: 'Lists names of workflows created in the account.',
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(ListWorkflowsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
