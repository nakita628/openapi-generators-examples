import { os } from '@orpc/server'
import * as z from 'zod'
import { ExportTaskIdSchema, FilterSchema } from '../components'

export const getActionDescribeExportTasks = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeExportTasks',
    description:
      'Describes the specified export instance tasks or all of your export instance tasks.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ExportTaskId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(ExportTaskIdSchema, z.any())),
        )
        .exactOptional(),
      Filter: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(FilterSchema, z.any())),
        )
        .exactOptional(),
      Action: z.literal('DescribeExportTasks'),
      Version: z.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeExportTasks = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeExportTasks',
    description:
      'Describes the specified export instance tasks or all of your export instance tasks.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('DescribeExportTasks'), Version: z.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
