import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema, ImportImageTaskIdSchema } from '../components'

export const getActionDescribeImportImageTasks = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeImportImageTasks',
    description:
      'Displays details about an import virtual machine or import snapshot tasks that are already created.',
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
          z.array(z.intersection(ImportImageTaskIdSchema, z.any())),
        )
        .exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeImportImageTasks'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeImportImageTasks = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeImportImageTasks',
    description:
      'Displays details about an import virtual machine or import snapshot tasks that are already created.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('DescribeImportImageTasks'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
