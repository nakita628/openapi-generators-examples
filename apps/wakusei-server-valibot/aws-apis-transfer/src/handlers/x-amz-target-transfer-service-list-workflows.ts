import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListWorkflowsResponseSchema } from '../components'

export const postXAmzTargetTransferServiceListWorkflows = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.ListWorkflows',
    description: 'Lists all of your workflows.',
    successDescription: 'Success',
  })
  .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
  .output(ListWorkflowsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
