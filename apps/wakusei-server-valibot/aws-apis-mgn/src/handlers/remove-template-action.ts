import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      actionID: v.pipe(
        v.pipe(v.string(), v.regex(/[0-9a-zA-Z]$/), v.minCodePoints(1), v.maxCodePoints(64)),
        v.description('Template post migration custom action ID to remove.'),
      ),
      launchConfigurationTemplateID: v.pipe(
        v.pipe(v.string(), v.regex(/^lct-[0-9a-zA-Z]{17}$/), v.codePoints(21)),
        v.description(
          'Launch configuration template ID of the post migration custom action to remove.',
        ),
      ),
    }),
  )
  .output(RemoveTemplateActionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
