import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DescribeSubscriptionFiltersResponseSchema,
  FilterNameSchema,
  LogGroupNameSchema,
} from '../components'

export const postXAmzTargetLogs20140328DescribeSubscriptionFilters = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Logs_20140328.DescribeSubscriptionFilters',
    description:
      'Lists the subscription filters for the specified log group. You can list all the subscription filters or filter the results by prefix. The results are ASCII-sorted by filter name.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      limit: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      logGroupName: z.intersection(
        LogGroupNameSchema,
        z.any().meta({ description: 'The name of the log group.' }),
      ),
      filterNamePrefix: z
        .intersection(
          FilterNameSchema,
          z
            .any()
            .meta({
              description:
                "The prefix to match. If you don't specify a value, no prefix filter is applied.",
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeSubscriptionFiltersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
