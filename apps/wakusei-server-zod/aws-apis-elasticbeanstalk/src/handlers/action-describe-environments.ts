import { os } from '@orpc/server'
import * as z from 'zod'
import { EnvironmentIdSchema, EnvironmentNameSchema } from '../components'

export const getActionDescribeEnvironments = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeEnvironments',
    description: 'Returns descriptions for existing environments.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ApplicationName: z.string().min(1).max(100).exactOptional(),
      VersionLabel: z.string().min(1).max(100).exactOptional(),
      EnvironmentIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(EnvironmentIdSchema),
        )
        .exactOptional(),
      EnvironmentNames: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(EnvironmentNameSchema),
        )
        .exactOptional(),
      IncludeDeleted: z.stringbool().exactOptional(),
      IncludedDeletedBackTo: z.iso.datetime({ offset: true }).exactOptional(),
      MaxRecords: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeEnvironments'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeEnvironments = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeEnvironments',
    description: 'Returns descriptions for existing environments.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('DescribeEnvironments'), Version: z.literal('2010-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
