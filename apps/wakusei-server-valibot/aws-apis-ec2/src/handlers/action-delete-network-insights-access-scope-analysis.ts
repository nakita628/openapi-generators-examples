import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteNetworkInsightsAccessScopeAnalysis = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteNetworkInsightsAccessScopeAnalysis',
    description: 'Deletes the specified Network Access Scope analysis.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      NetworkInsightsAccessScopeAnalysisId: v.string(),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('DeleteNetworkInsightsAccessScopeAnalysis'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteNetworkInsightsAccessScopeAnalysis = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteNetworkInsightsAccessScopeAnalysis',
    description: 'Deletes the specified Network Access Scope analysis.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('DeleteNetworkInsightsAccessScopeAnalysis'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
