import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      launchConfigurationTemplateID: v.pipe(
        v.pipe(v.string(), v.regex(/^lct-[0-9a-zA-Z]{17}$/), v.codePoints(21)),
        v.description('ID of resource to be deleted.'),
      ),
    }),
  )
  .output(DeleteLaunchConfigurationTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
