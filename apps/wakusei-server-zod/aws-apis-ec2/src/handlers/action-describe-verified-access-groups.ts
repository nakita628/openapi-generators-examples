import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema, VerifiedAccessGroupIdSchema } from '../components'

export const getActionDescribeVerifiedAccessGroups = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeVerifiedAccessGroups',
    description: 'Describe details of existing Verified Access groups.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      VerifiedAccessGroupId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(VerifiedAccessGroupIdSchema, z.any())),
        )
        .exactOptional(),
      VerifiedAccessInstanceId: z.string().exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(5).max(1000),
        )
        .exactOptional(),
      NextToken: z.string().exactOptional(),
      Filter: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(FilterSchema, z.any())),
        )
        .exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DescribeVerifiedAccessGroups'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeVerifiedAccessGroups = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeVerifiedAccessGroups',
    description: 'Describe details of existing Verified Access groups.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeVerifiedAccessGroups'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
