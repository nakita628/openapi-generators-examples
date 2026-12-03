import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema, NetworkInsightsAccessScopeAnalysisIdSchema } from '../components'

export const getActionDescribeNetworkInsightsAccessScopeAnalyses = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeNetworkInsightsAccessScopeAnalyses',
    description: 'Describes the specified Network Access Scope analyses.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      NetworkInsightsAccessScopeAnalysisId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(NetworkInsightsAccessScopeAnalysisIdSchema, z.any())),
        )
        .exactOptional(),
      NetworkInsightsAccessScopeId: z.string().exactOptional(),
      AnalysisStartTimeBegin: z.iso.datetime({ offset: true }).exactOptional(),
      AnalysisStartTimeEnd: z.iso.datetime({ offset: true }).exactOptional(),
      Filter: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(FilterSchema, z.any())),
        )
        .exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeNetworkInsightsAccessScopeAnalyses'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeNetworkInsightsAccessScopeAnalyses = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeNetworkInsightsAccessScopeAnalyses',
    description: 'Describes the specified Network Access Scope analyses.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeNetworkInsightsAccessScopeAnalyses'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
