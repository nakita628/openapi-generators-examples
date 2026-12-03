import { os } from '@orpc/server'
import { type } from 'arktype'
import { DefsOkTrueSchema } from '../components'

export const getWorkflowsUpdateStep = os
  .route({
    method: 'GET',
    path: '/workflows.updateStep',
    tags: ['workflows'],
    description: 'Update the configuration for a workflow extension step.',
    successDescription: 'Typical success response',
  })
  .input(
    type({
      workflow_step_edit_id: type('string'),
      'inputs?': type('string'),
      'outputs?': type('string'),
      'step_name?': type('string'),
      'step_image_url?': type('string'),
    }),
  )
  .output(
    type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
