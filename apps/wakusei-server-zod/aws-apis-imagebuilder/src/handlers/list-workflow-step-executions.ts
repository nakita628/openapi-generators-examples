import { os } from '@orpc/server'
import * as z from 'zod'
import { ListWorkflowStepExecutionsResponseSchema } from '../components'

export const postListWorkflowStepExecutions = os
  .route({
    method: 'POST',
    path: '/ListWorkflowStepExecutions',
    description:
      'Shows runtime data for each step in a runtime instance of the workflow that you specify in the request.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      workflowExecutionId: z
        .string()
        .regex(/^wf-[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/)
        .meta({
          description:
            'The unique identifier that Image Builder assigned to keep track of runtime details when it ran the workflow.',
        }),
    }),
  )
  .output(ListWorkflowStepExecutionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
