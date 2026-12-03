import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListWorkflowsResponseSchema } from '../components'

export const postXAmzTargetTransferServiceListWorkflows = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.ListWorkflows',
    description: 'Lists all of your workflows.',
    successDescription: 'Success',
  })
  .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
  .output(ListWorkflowsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
