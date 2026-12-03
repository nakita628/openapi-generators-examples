import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      EndpointName: v.optional(
        v.intersect([
          EndpointNameSchema,
          v.pipe(v.any(), v.description('Name of a specific endpoint to fetch schedules for.')),
        ]),
      ),
      SortBy: v.optional(
        v.intersect([
          MonitoringScheduleSortKeySchema,
          v.pipe(
            v.any(),
            v.description(
              'Whether to sort results by <code>Status</code>, <code>CreationTime</code>, <code>ScheduledTime</code> field. The default is <code>CreationTime</code>.',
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
              'Whether to sort the results in <code>Ascending</code> or <code>Descending</code> order. The default is <code>Descending</code>.',
            ),
          ),
        ]),
      ),
      NameContains: v.optional(
        v.intersect([
          NameContainsSchema,
          v.pipe(
            v.any(),
            v.description(
              'Filter for monitoring schedules whose name contains a specified string.',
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
              'A filter that returns only monitoring schedules created before a specified time.',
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
              'A filter that returns only monitoring schedules created after a specified time.',
            ),
          ),
        ]),
      ),
      LastModifiedTimeBefore: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns only monitoring schedules modified before a specified time.',
            ),
          ),
        ]),
      ),
      LastModifiedTimeAfter: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns only monitoring schedules modified after a specified time.',
            ),
          ),
        ]),
      ),
      StatusEquals: v.optional(
        v.intersect([
          ScheduleStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns only monitoring schedules modified before a specified time.',
            ),
          ),
        ]),
      ),
      MonitoringJobDefinitionName: v.optional(
        v.intersect([
          MonitoringJobDefinitionNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'Gets a list of the monitoring schedules for the specified monitoring job definition.',
            ),
          ),
        ]),
      ),
      MonitoringTypeEquals: v.optional(
        v.intersect([
          MonitoringTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'A filter that returns only the monitoring schedules for the specified monitoring type.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListMonitoringSchedulesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
