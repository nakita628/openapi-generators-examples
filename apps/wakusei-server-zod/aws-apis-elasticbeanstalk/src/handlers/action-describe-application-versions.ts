import { os } from '@orpc/server'
import * as z from 'zod'
import { VersionLabelSchema } from '../components'

export const getActionDescribeApplicationVersions = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeApplicationVersions',
    description: 'Retrieve a list of application versions.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ApplicationName: z.string().min(1).max(100).exactOptional(),
      VersionLabels: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(VersionLabelSchema),
        )
        .exactOptional(),
      MaxRecords: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeApplicationVersions'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeApplicationVersions = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeApplicationVersions',
    description: 'Retrieve a list of application versions.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DescribeApplicationVersions'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
