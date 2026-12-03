import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      logGroupName: v.intersect([
        LogGroupNameSchema,
        v.pipe(v.any(), v.description('The name of the log group.')),
      ]),
      filterNamePrefix: v.optional(
        v.intersect([
          FilterNameSchema,
          v.pipe(
            v.any(),
            v.description(
              "The prefix to match. If you don't specify a value, no prefix filter is applied.",
            ),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeSubscriptionFiltersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
