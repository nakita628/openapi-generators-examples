import { os } from '@orpc/server'
import * as z from 'zod'
import { ListWorkflowsResponseSchema } from '../components'

export const postXAmzTargetTransferServiceListWorkflows = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.ListWorkflows',
    description: 'Lists all of your workflows.',
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(ListWorkflowsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
