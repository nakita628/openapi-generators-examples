import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  EndpointNameSchema,
  ExecutionStatusSchema,
  ListMonitoringExecutionsResponseSchema,
  MonitoringExecutionSortKeySchema,
  MonitoringJobDefinitionNameSchema,
  MonitoringScheduleNameSchema,
  MonitoringTypeSchema,
  SortOrderSchema,
  TimestampSchema,
} from '../components'

export const postXAmzTargetSageMakerListMonitoringExecutions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.ListMonitoringExecutions',
    description: 'Returns list of all monitoring job executions.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      MonitoringScheduleName: v.optional(
        v.intersect([
          MonitoringScheduleNameSchema,
          v.pipe(v.any(), v.description('Name of a specific schedule to fetch jobs for.')),
        ]),
      ),
      EndpointName: v.optional(
        v.intersect([
          EndpointNameSchema,
          v.pipe(v.any(), v.description('Name of a specific endpoint to fetch jobs for.')),
        ]),
      ),
      SortBy: v.optional(
        v.intersect([
          MonitoringExecutionSortKeySchema,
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
      ScheduledTimeBefore: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('Filter for jobs scheduled before a specified time.')),
        ]),
      ),
      ScheduledTimeAfter: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('Filter for jobs scheduled after a specified time.')),
        ]),
      ),
      CreationTimeBefore: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('A filter that returns only jobs created before a specified time.'),
          ),
        ]),
      ),
      CreationTimeAfter: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('A filter that returns only jobs created after a specified time.'),
          ),
        ]),
      ),
      LastModifiedTimeBefore: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('A filter that returns only jobs modified after a specified time.'),
          ),
        ]),
      ),
      LastModifiedTimeAfter: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('A filter that returns only jobs modified before a specified time.'),
          ),
        ]),
      ),
      StatusEquals: v.optional(
        v.intersect([
          ExecutionStatusSchema,
          v.pipe(
            v.any(),
            v.description('A filter that retrieves only jobs with a specific status.'),
          ),
        ]),
      ),
      MonitoringJobDefinitionName: v.optional(
        v.intersect([
          MonitoringJobDefinitionNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'Gets a list of the monitoring job runs of the specified monitoring job definitions.',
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
              'A filter that returns only the monitoring job runs of the specified monitoring type.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListMonitoringExecutionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
