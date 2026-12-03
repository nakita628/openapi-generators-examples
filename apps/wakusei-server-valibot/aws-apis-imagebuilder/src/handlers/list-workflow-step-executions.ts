import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      workflowExecutionId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^wf-[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
          ),
        ),
        v.description(
          'The unique identifier that Image Builder assigned to keep track of runtime details when it ran the workflow.',
        ),
      ),
    }),
  )
  .output(ListWorkflowStepExecutionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
