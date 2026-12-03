import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  GetSnapshotsResponseSchema,
  IndexIdSchema,
  IntervalSchema,
  MetricTypeSchema,
} from '../components'

export const postXAmzTargetAWSKendraFrontendServiceGetSnapshots = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSKendraFrontendService.GetSnapshots',
    description:
      'Retrieves search metrics data. The data provides a snapshot of how your users interact with your search application and how effective the application is.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      IndexId: v.intersect([
        IndexIdSchema,
        v.pipe(v.any(), v.description('The identifier of the index to get search metrics data.')),
      ]),
      Interval: v.intersect([
        IntervalSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The time interval or time window to get search metrics data. The time interval uses the time zone of your index. You can view data in the following time windows:</p> <ul> <li> <p> <code>THIS_WEEK</code>: The current week, starting on the Sunday and ending on the day before the current date.</p> </li> <li> <p> <code>ONE_WEEK_AGO</code>: The previous week, starting on the Sunday and ending on the following Saturday.</p> </li> <li> <p> <code>TWO_WEEKS_AGO</code>: The week before the previous week, starting on the Sunday and ending on the following Saturday.</p> </li> <li> <p> <code>THIS_MONTH</code>: The current month, starting on the first day of the month and ending on the day before the current date.</p> </li> <li> <p> <code>ONE_MONTH_AGO</code>: The previous month, starting on the first day of the month and ending on the last day of the month.</p> </li> <li> <p> <code>TWO_MONTHS_AGO</code>: The month before the previous month, starting on the first day of the month and ending on last day of the month.</p> </li> </ul>',
          ),
        ),
      ]),
      MetricType: v.intersect([
        MetricTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The metric you want to retrieve. You can specify only one metric per call.</p> <p>For more information about the metrics you can view, see <a href="https://docs.aws.amazon.com/kendra/latest/dg/search-analytics.html">Gaining insights with search analytics</a>.</p>',
          ),
        ),
      ]),
    }),
  )
  .output(GetSnapshotsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
