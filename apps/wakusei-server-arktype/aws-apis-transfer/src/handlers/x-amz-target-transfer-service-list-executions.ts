import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListExecutionsResponseSchema, WorkflowIdSchema } from '../components'

export const postXAmzTargetTransferServiceListExecutions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.ListExecutions',
    description: 'Lists all executions for the specified workflow.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      WorkflowId: type(WorkflowIdSchema).and(
        type('unknown').describe('A unique identifier for the workflow.'),
      ),
    }),
  )
  .output(ListExecutionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
