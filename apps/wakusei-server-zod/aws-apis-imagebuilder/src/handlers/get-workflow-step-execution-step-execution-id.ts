import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      stepExecutionId: z
        .string()
        .regex(
          /^step-[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/,
        ),
    }),
  )
  .output(GetWorkflowStepExecutionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
