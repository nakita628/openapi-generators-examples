import { os } from '@orpc/server'
import * as z from 'zod'
import { ListExecutionsResponseSchema, WorkflowIdSchema } from '../components'

export const postXAmzTargetTransferServiceListExecutions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.ListExecutions',
    description: 'Lists all executions for the specified workflow.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      WorkflowId: z.intersection(
        WorkflowIdSchema,
        z.any().meta({ description: 'A unique identifier for the workflow.' }),
      ),
    }),
  )
  .output(ListExecutionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
