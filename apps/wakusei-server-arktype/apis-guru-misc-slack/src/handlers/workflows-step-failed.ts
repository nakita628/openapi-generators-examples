import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

export const getWorkflowsStepFailed = os
  .route({
    method: 'GET',
    path: '/workflows.stepFailed',
    tags: ['workflows'],
    description: "Indicate that an app's step in a workflow failed to execute.",
    successDescription: 'Typical success response',
  })
  .input(type({ workflow_step_execute_id: type('string'), error: type('string') }))
  .output(
    type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
