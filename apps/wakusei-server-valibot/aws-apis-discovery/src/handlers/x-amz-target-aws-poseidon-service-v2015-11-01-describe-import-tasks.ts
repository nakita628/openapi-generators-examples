import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DescribeImportTasksFilterListSchema,
  DescribeImportTasksResponseSchema,
} from '../components'

export const postXAmzTargetAWSPoseidonServiceV20151101DescribeImportTasks = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DescribeImportTasks',
    description:
      'Returns an array of import tasks for your account, including status information, times, IDs, the Amazon S3 Object URL for the import file, and more.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      filters: v.optional(
        v.intersect([
          DescribeImportTasksFilterListSchema,
          v.pipe(
            v.any(),
            v.description(
              "An array of name-value pairs that you provide to filter the results for the <code>DescribeImportTask</code> request to a specific subset of results. Currently, wildcard values aren't supported for filters.",
            ),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeImportTasksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
