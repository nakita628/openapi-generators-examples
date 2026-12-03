import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionAbortEnvironmentUpdate = os
  .route({
    method: 'GET',
    path: '/#Action=AbortEnvironmentUpdate',
    description:
      'Cancels in-progress environment configuration update or application version deployment.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      EnvironmentId: z.string().exactOptional(),
      EnvironmentName: z.string().min(4).max(40).exactOptional(),
      Action: z.literal('AbortEnvironmentUpdate'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionAbortEnvironmentUpdate = os
  .route({
    method: 'POST',
    path: '/#Action=AbortEnvironmentUpdate',
    description:
      'Cancels in-progress environment configuration update or application version deployment.',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('AbortEnvironmentUpdate'), Version: z.literal('2010-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
