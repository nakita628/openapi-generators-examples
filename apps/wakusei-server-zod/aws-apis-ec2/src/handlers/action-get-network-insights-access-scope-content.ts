import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionGetNetworkInsightsAccessScopeContent = os
  .route({
    method: 'GET',
    path: '/#Action=GetNetworkInsightsAccessScopeContent',
    description: 'Gets the content for the specified Network Access Scope.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      NetworkInsightsAccessScopeId: z.string(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('GetNetworkInsightsAccessScopeContent'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetNetworkInsightsAccessScopeContent = os
  .route({
    method: 'POST',
    path: '/#Action=GetNetworkInsightsAccessScopeContent',
    description: 'Gets the content for the specified Network Access Scope.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('GetNetworkInsightsAccessScopeContent'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
