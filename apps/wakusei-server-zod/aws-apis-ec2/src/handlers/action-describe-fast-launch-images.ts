import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema, ImageIdSchema } from '../components'

export const getActionDescribeFastLaunchImages = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeFastLaunchImages',
    description: 'Describe details for Windows AMIs that are configured for faster launching.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ImageId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(ImageIdSchema, z.any())),
        )
        .exactOptional(),
      Filter: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(FilterSchema, z.any())),
        )
        .exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(200),
        )
        .exactOptional(),
      NextToken: z.string().exactOptional(),
      DryRun: z.stringbool().exactOptional(),
      Action: z.literal('DescribeFastLaunchImages'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeFastLaunchImages = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeFastLaunchImages',
    description: 'Describe details for Windows AMIs that are configured for faster launching.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeFastLaunchImages'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
