import { os } from '@orpc/server'
import * as v from 'valibot'
import { LaunchConfigurationSchema } from '../components'

export const postGetLaunchConfiguration = os
  .route({
    method: 'POST',
    path: '/GetLaunchConfiguration',
    description: 'Lists all LaunchConfigurations available, filtered by Source Server IDs.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      sourceServerID: v.pipe(
        v.pipe(v.string(), v.regex(/^s-[0-9a-zA-Z]{17}$/), v.codePoints(19)),
        v.description('Request to get Launch Configuration information by Source Server ID.'),
      ),
    }),
  )
  .output(LaunchConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
