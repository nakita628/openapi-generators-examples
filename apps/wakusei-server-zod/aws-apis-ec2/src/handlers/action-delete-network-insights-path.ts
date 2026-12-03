import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteNetworkInsightsPath = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteNetworkInsightsPath',
    description: 'Deletes the specified path.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      NetworkInsightsPathId: z.string(),
      Action: z.literal('DeleteNetworkInsightsPath'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteNetworkInsightsPath = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteNetworkInsightsPath',
    description: 'Deletes the specified path.',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('DeleteNetworkInsightsPath'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
