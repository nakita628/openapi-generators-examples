import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      launchConfigurationTemplateID: z
        .string()
        .regex(/^lct-[0-9a-zA-Z]{17}$/)
        .length(21)
        .meta({ description: 'ID of resource to be deleted.' }),
    }),
  )
  .output(DeleteLaunchConfigurationTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
