import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteNetworkInsightsAccessScope = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteNetworkInsightsAccessScope',
    description: 'Deletes the specified Network Access Scope.',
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
      NetworkInsightsAccessScopeId: v.string(),
      Action: v.literal('DeleteNetworkInsightsAccessScope'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteNetworkInsightsAccessScope = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteNetworkInsightsAccessScope',
    description: 'Deletes the specified Network Access Scope.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('DeleteNetworkInsightsAccessScope'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
