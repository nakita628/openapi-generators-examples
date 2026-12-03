import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'MonitoringScheduleName?': type(MonitoringScheduleNameSchema).and(
        type('unknown').describe('The name of a monitoring schedule.'),
      ),
      'MonitoringAlertName?': type(MonitoringAlertNameSchema).and(
        type('unknown').describe('The name of a monitoring alert.'),
      ),
      'SortBy?': type(MonitoringAlertHistorySortKeySchema).and(
        type('unknown').describe(
          'The field used to sort results. The default is <code>CreationTime</code>.',
        ),
      ),
      'SortOrder?': type(SortOrderSchema).and(
        type('unknown').describe(
          'The sort order, whether <code>Ascending</code> or <code>Descending</code>, of the alert history. The default is <code>Descending</code>.',
        ),
      ),
      'CreationTimeBefore?': type(TimestampSchema).and(
        type('unknown').describe(
          'A filter that returns only alerts created on or before the specified time.',
        ),
      ),
      'CreationTimeAfter?': type(TimestampSchema).and(
        type('unknown').describe(
          'A filter that returns only alerts created on or after the specified time.',
        ),
      ),
      'StatusEquals?': type(MonitoringAlertStatusSchema).and(
        type('unknown').describe('A filter that retrieves only alerts with a specific status.'),
      ),
    }),
  )
  .output(ListMonitoringAlertHistoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
