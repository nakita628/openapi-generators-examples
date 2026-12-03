import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      actionID: type('string')
        .and(/[0-9a-zA-Z]$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('Template post migration custom action ID to remove.'),
      launchConfigurationTemplateID: type('string')
        .and(/^lct-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'))
        .describe(
          'Launch configuration template ID of the post migration custom action to remove.',
        ),
    }),
  )
  .output(RemoveTemplateActionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
