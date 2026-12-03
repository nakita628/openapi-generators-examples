import { os } from '@orpc/server'
import { type } from 'arktype'
import { LaunchConfigurationSchema } from '../components'

export const postGetLaunchConfiguration = os
  .route({
    method: 'POST',
    path: '/GetLaunchConfiguration',
    description: 'Lists all LaunchConfigurations available, filtered by Source Server IDs.',
    successDescription: 'Success',
  })
  .input(
    type({
      sourceServerID: type('string')
        .and(/^s-[0-9a-zA-Z]{17}$/)
        .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))
        .describe('Request to get Launch Configuration information by Source Server ID.'),
    }),
  )
  .output(LaunchConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
