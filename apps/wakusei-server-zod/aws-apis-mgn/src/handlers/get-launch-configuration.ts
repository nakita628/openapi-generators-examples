import { os } from '@orpc/server'
import * as z from 'zod'
import { LaunchConfigurationSchema } from '../components'

export const postGetLaunchConfiguration = os
  .route({
    method: 'POST',
    path: '/GetLaunchConfiguration',
    description: 'Lists all LaunchConfigurations available, filtered by Source Server IDs.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      sourceServerID: z
        .string()
        .regex(/^s-[0-9a-zA-Z]{17}$/)
        .length(19)
        .meta({
          description: 'Request to get Launch Configuration information by Source Server ID.',
        }),
    }),
  )
  .output(LaunchConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
