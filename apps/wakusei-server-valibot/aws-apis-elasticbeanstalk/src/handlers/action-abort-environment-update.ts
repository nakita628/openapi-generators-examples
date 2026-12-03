import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionAbortEnvironmentUpdate = os
  .route({
    method: 'GET',
    path: '/#Action=AbortEnvironmentUpdate',
    description:
      'Cancels in-progress environment configuration update or application version deployment.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      EnvironmentId: v.optional(v.string()),
      EnvironmentName: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))),
      Action: v.literal('AbortEnvironmentUpdate'),
      Version: v.literal('2010-12-01'),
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
    v.object({ Action: v.literal('AbortEnvironmentUpdate'), Version: v.literal('2010-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
