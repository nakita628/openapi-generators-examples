import { os } from '@orpc/server'
import * as z from 'zod'
import { RemoveTemplateActionResponseSchema } from '../components'

export const postRemoveTemplateAction = os
  .route({
    method: 'POST',
    path: '/RemoveTemplateAction',
    description: 'Remove template post migration custom action.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    z.object({
      actionID: z
        .string()
        .regex(/[0-9a-zA-Z]$/)
        .min(1)
        .max(64)
        .meta({ description: 'Template post migration custom action ID to remove.' }),
      launchConfigurationTemplateID: z
        .string()
        .regex(/^lct-[0-9a-zA-Z]{17}$/)
        .length(21)
        .meta({
          description:
            'Launch configuration template ID of the post migration custom action to remove.',
        }),
    }),
  )
  .output(RemoveTemplateActionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
