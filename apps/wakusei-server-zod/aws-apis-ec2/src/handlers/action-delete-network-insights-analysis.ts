import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteNetworkInsightsAnalysis = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteNetworkInsightsAnalysis',
    description: 'Deletes the specified network insights analysis.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      NetworkInsightsAnalysisId: z.string(),
      Action: z.literal('DeleteNetworkInsightsAnalysis'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteNetworkInsightsAnalysis = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteNetworkInsightsAnalysis',
    description: 'Deletes the specified network insights analysis.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DeleteNetworkInsightsAnalysis'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
