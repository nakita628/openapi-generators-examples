import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDescribeSpotFleetInstances = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeSpotFleetInstances',
    description: 'Describes the running instances for the specified Spot Fleet.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      NextToken: z.string().exactOptional(),
      SpotFleetRequestId: z.string(),
      Action: z.literal('DescribeSpotFleetInstances'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeSpotFleetInstances = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeSpotFleetInstances',
    description: 'Describes the running instances for the specified Spot Fleet.',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('DescribeSpotFleetInstances'), Version: z.literal('2016-11-15') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
