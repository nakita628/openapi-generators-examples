import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetWorkflowExecutionResponseSchema } from '../components'

export const getGetWorkflowExecutionWorkflowExecutionId = os
  .route({
    method: 'GET',
    path: '/GetWorkflowExecution#workflowExecutionId',
    description:
      'Get the runtime information that was logged for a specific runtime instance of the workflow.',
    successDescription: 'Success',
  })
  .input(
    type({
      workflowExecutionId: type('string').and(
        /^wf-[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
      ),
    }),
  )
  .output(GetWorkflowExecutionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
