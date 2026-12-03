import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema, VerifiedAccessInstanceIdSchema } from '../components'

export const getActionDescribeVerifiedAccessInstanceLoggingConfigurations = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeVerifiedAccessInstanceLoggingConfigurations',
    description:
      'Describes the current logging configuration for the Amazon Web Services Verified Access instances.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      VerifiedAccessInstanceId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(VerifiedAccessInstanceIdSchema, z.any())),
        )
        .exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(10),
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
      Action: z.literal('DescribeVerifiedAccessInstanceLoggingConfigurations'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeVerifiedAccessInstanceLoggingConfigurations = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeVerifiedAccessInstanceLoggingConfigurations',
    description:
      'Describes the current logging configuration for the Amazon Web Services Verified Access instances.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeVerifiedAccessInstanceLoggingConfigurations'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
