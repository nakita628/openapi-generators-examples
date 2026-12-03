import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      ExportTaskIdentifier: v.optional(v.string()),
      SourceArn: v.optional(v.string()),
      Filters: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([FilterSchema, v.any()])),
        ),
      ),
      Marker: v.optional(v.string()),
      MaxRecords: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 20, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(20),
          v.maxValue(100),
        ),
      ),
      SourceType: v.optional(v.picklist(['SNAPSHOT', 'CLUSTER'])),
      Action: v.literal('DescribeExportTasks'),
      Version: v.literal('2014-10-31'),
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
    v.object({
      MaxRecords: v.optional(v.string()),
      Marker: v.optional(v.string()),
      Action: v.literal('DescribeExportTasks'),
      Version: v.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
