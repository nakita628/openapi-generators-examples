import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionTerminateEnvironment = os
  .route({
    method: 'GET',
    path: '/#Action=TerminateEnvironment',
    description: 'Terminates the specified environment.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      EnvironmentId: z.string().exactOptional(),
      EnvironmentName: z.string().min(4).max(40).exactOptional(),
      TerminateResources: z.stringbool().exactOptional(),
      ForceTerminate: z.stringbool().exactOptional(),
      Action: z.literal('TerminateEnvironment'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionTerminateEnvironment = os
  .route({
    method: 'POST',
    path: '/#Action=TerminateEnvironment',
    description: 'Terminates the specified environment.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('TerminateEnvironment'), Version: z.literal('2010-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
