import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteNetworkInsightsPath = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteNetworkInsightsPath',
    description: 'Deletes the specified path.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      NetworkInsightsPathId: v.string(),
      Action: v.literal('DeleteNetworkInsightsPath'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteNetworkInsightsPath = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteNetworkInsightsPath',
    description: 'Deletes the specified path.',
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('DeleteNetworkInsightsPath'), Version: v.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
