import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'limit?': type('string'),
      'nextToken?': type('string'),
      logGroupName: type(LogGroupNameSchema).and(
        type('unknown').describe('The name of the log group.'),
      ),
      'filterNamePrefix?': type(FilterNameSchema).and(
        type('unknown').describe(
          "The prefix to match. If you don't specify a value, no prefix filter is applied.",
        ),
      ),
    }),
  )
  .output(DescribeSubscriptionFiltersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
