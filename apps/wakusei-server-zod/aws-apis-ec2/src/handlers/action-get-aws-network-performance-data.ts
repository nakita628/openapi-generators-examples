import { os } from '@orpc/server'
import * as z from 'zod'
import { DataQuerySchema } from '../components'

export const getActionGetAwsNetworkPerformanceData = os
  .route({
    method: 'GET',
    path: '/#Action=GetAwsNetworkPerformanceData',
    description: 'Gets network performance data.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DataQuery: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(DataQuerySchema),
        )
        .exactOptional(),
      StartTime: z.iso.datetime({ offset: true }).exactOptional(),
      EndTime: z.iso.datetime({ offset: true }).exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      NextToken: z.string().exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('GetAwsNetworkPerformanceData'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetAwsNetworkPerformanceData = os
  .route({
    method: 'POST',
    path: '/#Action=GetAwsNetworkPerformanceData',
    description: 'Gets network performance data.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('GetAwsNetworkPerformanceData'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
