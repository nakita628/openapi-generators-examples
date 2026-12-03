import { os } from '@orpc/server'
import * as z from 'zod'
import {
  EndpointNameSchema,
  ListMonitoringSchedulesResponseSchema,
  MonitoringJobDefinitionNameSchema,
  MonitoringScheduleSortKeySchema,
  MonitoringTypeSchema,
  NameContainsSchema,
  ScheduleStatusSchema,
  SortOrderSchema,
  TimestampSchema,
} from '../components'

export const postXAmzTargetSageMakerListMonitoringSchedules = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListMonitoringSchedules',
    description: 'Returns list of all monitoring schedules.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      EndpointName: z
        .intersection(
          EndpointNameSchema,
          z.any().meta({ description: 'Name of a specific endpoint to fetch schedules for.' }),
        )
        .exactOptional(),
      SortBy: z
        .intersection(
          MonitoringScheduleSortKeySchema,
          z
            .any()
            .meta({
              description:
                'Whether to sort results by <code>Status</code>, <code>CreationTime</code>, <code>ScheduledTime</code> field. The default is <code>CreationTime</code>.',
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
                'Whether to sort the results in <code>Ascending</code> or <code>Descending</code> order. The default is <code>Descending</code>.',
            }),
        )
        .exactOptional(),
      NameContains: z
        .intersection(
          NameContainsSchema,
          z
            .any()
            .meta({
              description:
                'Filter for monitoring schedules whose name contains a specified string.',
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
                'A filter that returns only monitoring schedules created before a specified time.',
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
                'A filter that returns only monitoring schedules created after a specified time.',
            }),
        )
        .exactOptional(),
      LastModifiedTimeBefore: z
        .intersection(
          TimestampSchema,
          z
            .any()
            .meta({
              description:
                'A filter that returns only monitoring schedules modified before a specified time.',
            }),
        )
        .exactOptional(),
      LastModifiedTimeAfter: z
        .intersection(
          TimestampSchema,
          z
            .any()
            .meta({
              description:
                'A filter that returns only monitoring schedules modified after a specified time.',
            }),
        )
        .exactOptional(),
      StatusEquals: z
        .intersection(
          ScheduleStatusSchema,
          z
            .any()
            .meta({
              description:
                'A filter that returns only monitoring schedules modified before a specified time.',
            }),
        )
        .exactOptional(),
      MonitoringJobDefinitionName: z
        .intersection(
          MonitoringJobDefinitionNameSchema,
          z
            .any()
            .meta({
              description:
                'Gets a list of the monitoring schedules for the specified monitoring job definition.',
            }),
        )
        .exactOptional(),
      MonitoringTypeEquals: z
        .intersection(
          MonitoringTypeSchema,
          z
            .any()
            .meta({
              description:
                'A filter that returns only the monitoring schedules for the specified monitoring type.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListMonitoringSchedulesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
