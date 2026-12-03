import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema, LaunchTemplateIdSchema, LaunchTemplateNameSchema } from '../components'

export const getActionDescribeLaunchTemplates = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeLaunchTemplates',
    description: 'Describes one or more launch templates.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      LaunchTemplateId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(LaunchTemplateIdSchema, z.any())),
        )
        .exactOptional(),
      LaunchTemplateName: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(LaunchTemplateNameSchema, z.any())),
        )
        .exactOptional(),
      Filter: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(FilterSchema, z.any())),
        )
        .exactOptional(),
      NextToken: z.string().exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(200),
        )
        .exactOptional(),
      Action: z.literal('DescribeLaunchTemplates'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeLaunchTemplates = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeLaunchTemplates',
    description: 'Describes one or more launch templates.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeLaunchTemplates'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
