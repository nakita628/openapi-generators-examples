import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListExecutionsResponseSchema, WorkflowIdSchema } from '../components'

export const postXAmzTargetTransferServiceListExecutions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.ListExecutions',
    description: 'Lists all executions for the specified workflow.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      WorkflowId: v.intersect([
        WorkflowIdSchema,
        v.pipe(v.any(), v.description('A unique identifier for the workflow.')),
      ]),
    }),
  )
  .output(ListExecutionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
