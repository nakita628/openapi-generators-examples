import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterSchema } from '../components'

export const getActionDescribeExportTasks = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeExportTasks',
    description:
      'Returns information about a snapshot or cluster export to Amazon S3. This API operation supports pagination.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ExportTaskIdentifier: z.string().exactOptional(),
      SourceArn: z.string().exactOptional(),
      Filters: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(FilterSchema, z.any())),
        )
        .exactOptional(),
      Marker: z.string().exactOptional(),
      MaxRecords: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(20).max(100),
        )
        .exactOptional(),
      SourceType: z.enum(['SNAPSHOT', 'CLUSTER']).exactOptional(),
      Action: z.literal('DescribeExportTasks'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeExportTasks = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeExportTasks',
    description:
      'Returns information about a snapshot or cluster export to Amazon S3. This API operation supports pagination.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxRecords: z.string().exactOptional(),
      Marker: z.string().exactOptional(),
      Action: z.literal('DescribeExportTasks'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
