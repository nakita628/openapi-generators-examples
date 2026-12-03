import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      MonitoringScheduleName: z
        .intersection(
          MonitoringScheduleNameSchema,
          z.any().meta({ description: 'The name of a monitoring schedule.' }),
        )
        .exactOptional(),
      MonitoringAlertName: z
        .intersection(
          MonitoringAlertNameSchema,
          z.any().meta({ description: 'The name of a monitoring alert.' }),
        )
        .exactOptional(),
      SortBy: z
        .intersection(
          MonitoringAlertHistorySortKeySchema,
          z
            .any()
            .meta({
              description:
                'The field used to sort results. The default is <code>CreationTime</code>.',
            }),
        )
        .exactOptional(),
      SortOrder: z
        .intersection(
          SortOrderSchema,
          z
            .any()
            .meta({
              description:
                'The sort order, whether <code>Ascending</code> or <code>Descending</code>, of the alert history. The default is <code>Descending</code>.',
            }),
        )
        .exactOptional(),
      CreationTimeBefore: z
        .intersection(
          TimestampSchema,
          z
            .any()
            .meta({
              description:
                'A filter that returns only alerts created on or before the specified time.',
            }),
        )
        .exactOptional(),
      CreationTimeAfter: z
        .intersection(
          TimestampSchema,
          z
            .any()
            .meta({
              description:
                'A filter that returns only alerts created on or after the specified time.',
            }),
        )
        .exactOptional(),
      StatusEquals: z
        .intersection(
          MonitoringAlertStatusSchema,
          z
            .any()
            .meta({ description: 'A filter that retrieves only alerts with a specific status.' }),
        )
        .exactOptional(),
    }),
  )
  .output(ListMonitoringAlertHistoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
