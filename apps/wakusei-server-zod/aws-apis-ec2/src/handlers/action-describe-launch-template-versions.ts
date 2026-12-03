import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema, StringSchema } from '../components'

export const getActionDescribeLaunchTemplateVersions = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeLaunchTemplateVersions',
    description:
      'Describes one or more versions of a specified launch template. You can describe all versions, individual versions, or a range of versions. You can also describe all the latest versions or all the default versions of all the launch templates in your account.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      LaunchTemplateId: z.string().exactOptional(),
      LaunchTemplateName: z
        .string()
        .regex(/[a-zA-Z0-9\(\)\.\-\/_]+/)
        .min(3)
        .max(128)
        .exactOptional(),
      LaunchTemplateVersion: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        )
        .exactOptional(),
      MinVersion: z.string().exactOptional(),
      MaxVersion: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      Filter: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(FilterSchema, z.any())),
        )
        .exactOptional(),
      ResolveAlias: z.stringbool().exactOptional(),
      Action: z.literal('DescribeLaunchTemplateVersions'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeLaunchTemplateVersions = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeLaunchTemplateVersions',
    description:
      'Describes one or more versions of a specified launch template. You can describe all versions, individual versions, or a range of versions. You can also describe all the latest versions or all the default versions of all the launch templates in your account.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeLaunchTemplateVersions'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
