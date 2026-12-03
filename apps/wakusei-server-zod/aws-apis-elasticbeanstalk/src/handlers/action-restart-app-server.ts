import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionRestartAppServer = os
  .route({
    method: 'GET',
    path: '/#Action=RestartAppServer',
    description:
      'Causes the environment to restart the application container server running on each Amazon EC2 instance.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      EnvironmentId: z.string().exactOptional(),
      EnvironmentName: z.string().min(4).max(40).exactOptional(),
      Action: z.literal('RestartAppServer'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionRestartAppServer = os
  .route({
    method: 'POST',
    path: '/#Action=RestartAppServer',
    description:
      'Causes the environment to restart the application container server running on each Amazon EC2 instance.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('RestartAppServer'), Version: z.literal('2010-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
