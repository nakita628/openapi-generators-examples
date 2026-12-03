import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionGetNetworkInsightsAccessScopeAnalysisFindings = os
  .route({
    method: 'GET',
    path: '/#Action=GetNetworkInsightsAccessScopeAnalysisFindings',
    description: 'Gets the findings for the specified Network Access Scope analysis.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      NetworkInsightsAccessScopeAnalysisId: z.string(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      NextToken: z.string().exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('GetNetworkInsightsAccessScopeAnalysisFindings'),
      Version: z.literal('2016-11-15'),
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
    z.object({
      Action: z.literal('GetNetworkInsightsAccessScopeAnalysisFindings'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
