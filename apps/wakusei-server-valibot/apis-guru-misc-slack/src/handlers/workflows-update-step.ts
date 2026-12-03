import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      workflow_step_edit_id: v.string(),
      inputs: v.optional(v.string()),
      outputs: v.optional(v.string()),
      step_name: v.optional(v.string()),
      step_image_url: v.optional(v.string()),
    }),
  )
  .output(
    v.pipe(
      v.looseObject({ ok: DefsOkTrueSchema }),
      v.description(
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
