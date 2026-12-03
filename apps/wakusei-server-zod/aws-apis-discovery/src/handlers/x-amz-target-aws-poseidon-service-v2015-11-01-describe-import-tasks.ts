import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      filters: z
        .intersection(
          DescribeImportTasksFilterListSchema,
          z
            .any()
            .meta({
              description:
                "An array of name-value pairs that you provide to filter the results for the <code>DescribeImportTask</code> request to a specific subset of results. Currently, wildcard values aren't supported for filters.",
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeImportTasksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
