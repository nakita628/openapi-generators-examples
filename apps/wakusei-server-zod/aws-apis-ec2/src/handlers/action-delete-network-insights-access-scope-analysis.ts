import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteNetworkInsightsAccessScopeAnalysis = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteNetworkInsightsAccessScopeAnalysis',
    description: 'Deletes the specified Network Access Scope analysis.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      NetworkInsightsAccessScopeAnalysisId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DeleteNetworkInsightsAccessScopeAnalysis'),
      Version: z.literal('2016-11-15'),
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
    z.object({
      Action: z.literal('DeleteNetworkInsightsAccessScopeAnalysis'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
