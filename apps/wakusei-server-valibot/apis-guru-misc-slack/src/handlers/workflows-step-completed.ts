import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

export const getWorkflowsStepCompleted = os
  .route({
    method: 'GET',
    path: '/workflows.stepCompleted',
    tags: ['workflows'],
    description: "Indicate that an app's step in a workflow completed execution.",
    successDescription: 'Typical success response',
  })
  .input(v.object({ workflow_step_execute_id: v.string(), outputs: v.optional(v.string()) }))
  .output(
    v.pipe(
      v.looseObject({ ok: DefsOkTrueSchema }),
      v.description(
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
