import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      workflowExecutionId: type('string')
        .and(/^wf-[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/)
        .describe(
          'The unique identifier that Image Builder assigned to keep track of runtime details when it ran the workflow.',
        ),
    }),
  )
  .output(ListWorkflowStepExecutionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
