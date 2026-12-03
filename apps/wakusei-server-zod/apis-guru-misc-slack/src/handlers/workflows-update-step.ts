import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      workflow_step_edit_id: z.string(),
      inputs: z.string().exactOptional(),
      outputs: z.string().exactOptional(),
      step_name: z.string().exactOptional(),
      step_image_url: z.string().exactOptional(),
    }),
  )
  .output(
    z
      .looseObject({ ok: DefsOkTrueSchema })
      .meta({
        description:
          'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
