import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionTerminateEnvironment = os
  .route({
    method: 'GET',
    path: '/#Action=TerminateEnvironment',
    description: 'Terminates the specified environment.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      EnvironmentId: v.optional(v.string()),
      EnvironmentName: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))),
      TerminateResources: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      ForceTerminate: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('TerminateEnvironment'),
      Version: v.literal('2010-12-01'),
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
  .input(v.object({ Action: v.literal('TerminateEnvironment'), Version: v.literal('2010-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
