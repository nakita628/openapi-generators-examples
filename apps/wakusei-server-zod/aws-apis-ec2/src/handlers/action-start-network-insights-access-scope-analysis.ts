import { os } from '@orpc/server'
import * as z from 'zod'
import { TagSpecificationSchema } from '../components'

export const getActionStartNetworkInsightsAccessScopeAnalysis = os
  .route({
    method: 'GET',
    path: '/#Action=StartNetworkInsightsAccessScopeAnalysis',
    description: 'Starts analyzing the specified Network Access Scope.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      NetworkInsightsAccessScopeId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      TagSpecification: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TagSpecificationSchema, z.any())),
        )
        .exactOptional(),
      ClientToken: z.string(),
      Action: z.literal('StartNetworkInsightsAccessScopeAnalysis'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionStartNetworkInsightsAccessScopeAnalysis = os
  .route({
    method: 'POST',
    path: '/#Action=StartNetworkInsightsAccessScopeAnalysis',
    description: 'Starts analyzing the specified Network Access Scope.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('StartNetworkInsightsAccessScopeAnalysis'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
