import { os } from '@orpc/server'
import * as z from 'zod'
import { SpotFleetRequestIdSchema } from '../components'

export const getActionDescribeSpotFleetRequests = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeSpotFleetRequests',
    description:
      '<p>Describes your Spot Fleet requests.</p> <p>Spot Fleet requests are deleted 48 hours after they are canceled and their instances are terminated.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      NextToken: z.string().exactOptional(),
      SpotFleetRequestId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(SpotFleetRequestIdSchema, z.any())),
        )
        .exactOptional(),
      Action: z.literal('DescribeSpotFleetRequests'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeSpotFleetRequests = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeSpotFleetRequests',
    description:
      '<p>Describes your Spot Fleet requests.</p> <p>Spot Fleet requests are deleted 48 hours after they are canceled and their instances are terminated.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeSpotFleetRequests'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
