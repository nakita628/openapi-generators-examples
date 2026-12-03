import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionGetNetworkInsightsAccessScopeAnalysisFindings = os
  .route({
    method: 'GET',
    path: '/#Action=GetNetworkInsightsAccessScopeAnalysisFindings',
    description: 'Gets the findings for the specified Network Access Scope analysis.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      NetworkInsightsAccessScopeAnalysisId: v.string(),
      MaxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      NextToken: v.optional(v.string()),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('GetNetworkInsightsAccessScopeAnalysisFindings'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetNetworkInsightsAccessScopeAnalysisFindings = os
  .route({
    method: 'POST',
    path: '/#Action=GetNetworkInsightsAccessScopeAnalysisFindings',
    description: 'Gets the findings for the specified Network Access Scope analysis.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('GetNetworkInsightsAccessScopeAnalysisFindings'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
