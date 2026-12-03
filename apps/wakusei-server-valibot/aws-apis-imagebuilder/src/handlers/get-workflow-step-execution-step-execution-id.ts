import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetWorkflowStepExecutionResponseSchema } from '../components'

export const getGetWorkflowStepExecutionStepExecutionId = os
  .route({
    method: 'GET',
    path: '/GetWorkflowStepExecution#stepExecutionId',
    description:
      'Get the runtime information that was logged for a specific runtime instance of the workflow step.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      stepExecutionId: v.pipe(
        v.string(),
        v.regex(
          /^step-[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
        ),
      ),
    }),
  )
  .output(GetWorkflowStepExecutionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
