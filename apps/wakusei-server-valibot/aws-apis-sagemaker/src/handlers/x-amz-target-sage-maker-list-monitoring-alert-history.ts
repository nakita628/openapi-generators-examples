import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ListMonitoringAlertHistoryResponseSchema,
  MonitoringAlertHistorySortKeySchema,
  MonitoringAlertNameSchema,
  MonitoringAlertStatusSchema,
  MonitoringScheduleNameSchema,
  SortOrderSchema,
  TimestampSchema,
} from '../components'

export const postXAmzTargetSageMakerListMonitoringAlertHistory = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListMonitoringAlertHistory',
    description: 'Gets a list of past alerts in a model monitoring schedule.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      MonitoringScheduleName: v.optional(
        v.intersect([
          MonitoringScheduleNameSchema,
          v.pipe(v.any(), v.description('The name of a monitoring schedule.')),
        ]),
      ),
      MonitoringAlertName: v.optional(
        v.intersect([
          MonitoringAlertNameSchema,
          v.pipe(v.any(), v.description('The name of a monitoring alert.')),
        ]),
      ),
      SortBy: v.optional(
        v.intersect([
          MonitoringAlertHistorySortKeySchema,
          v.pipe(
            v.any(),
            v.description(
              'The field used to sort results. The default is <code>CreationTime</code>.',
            ),
          ),
        ]),
      ),
      SortOrder: v.optional(
        v.intersect([
          SortOrderSchema,
          v.pipe(
            v.any(),
            v.description(
              'The sort order, whether <code>Ascending</code> or <code>Descending</code>, of the alert history. The default is <code>Descending</code>.',
            ),
          ),
        ]),
      ),
      CreationTimeBefore: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns only alerts created on or before the specified time.',
            ),
          ),
        ]),
      ),
      CreationTimeAfter: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns only alerts created on or after the specified time.',
            ),
          ),
        ]),
      ),
      StatusEquals: v.optional(
        v.intersect([
          MonitoringAlertStatusSchema,
          v.pipe(
            v.any(),
            v.description('A filter that retrieves only alerts with a specific status.'),
          ),
        ]),
      ),
    }),
  )
  .output(ListMonitoringAlertHistoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
