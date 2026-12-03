import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema, ImportSnapshotTaskIdSchema } from '../components'

export const getActionDescribeImportSnapshotTasks = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeImportSnapshotTasks',
    description: 'Describes your import snapshot tasks.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DryRun: z.stringbool().exactOptional(),
      Filters: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(FilterSchema, z.any())),
        )
        .exactOptional(),
      ImportTaskId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(ImportSnapshotTaskIdSchema, z.any())),
        )
        .exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeImportSnapshotTasks'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeImportSnapshotTasks = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeImportSnapshotTasks',
    description: 'Describes your import snapshot tasks.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeImportSnapshotTasks'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
