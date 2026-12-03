import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteNetworkInsightsAccessScope = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteNetworkInsightsAccessScope',
    description: 'Deletes the specified Network Access Scope.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      NetworkInsightsAccessScopeId: z.string(),
      Action: z.literal('DeleteNetworkInsightsAccessScope'),
      Version: z.literal('2016-11-15'),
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
    z.object({
      Action: z.literal('DeleteNetworkInsightsAccessScope'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
