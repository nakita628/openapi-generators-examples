import { os } from '@orpc/server'
import { type } from 'arktype'
import { DeleteLaunchConfigurationTemplateResponseSchema } from '../components'

export const postDeleteLaunchConfigurationTemplate = os
  .route({
    method: 'POST',
    path: '/DeleteLaunchConfigurationTemplate',
    description: 'Deletes a single Launch Configuration Template by ID.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      launchConfigurationTemplateID: type('string')
        .and(/^lct-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'))
        .describe('ID of resource to be deleted.'),
    }),
  )
  .output(DeleteLaunchConfigurationTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
