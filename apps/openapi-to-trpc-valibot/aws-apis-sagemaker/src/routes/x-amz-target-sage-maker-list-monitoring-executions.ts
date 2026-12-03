import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const XAmzTargetSageMakerListMonitoringExecutionsRouter = t.router({
  postXAmzTargetSageMakerListMonitoringExecutions: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          MonitoringScheduleName: v.intersect([
            MonitoringScheduleNameSchema,
            v.pipe(v.any(), v.description('Name of a specific schedule to fetch jobs for.')),
          ]),
          EndpointName: v.intersect([
            EndpointNameSchema,
            v.pipe(v.any(), v.description('Name of a specific endpoint to fetch jobs for.')),
          ]),
          SortBy: v.intersect([
            MonitoringExecutionSortKeySchema,
            v.pipe(
              v.any(),
              v.description(
                'Whether to sort results by <code>Status</code>, <code>CreationTime</code>, <code>ScheduledTime</code> field. The default is <code>CreationTime</code>.',
              ),
            ),
          ]),
          SortOrder: v.intersect([
            SortOrderSchema,
            v.pipe(
              v.any(),
              v.description(
                'Whether to sort the results in <code>Ascending</code> or <code>Descending</code> order. The default is <code>Descending</code>.',
              ),
            ),
          ]),
          ScheduledTimeBefore: v.intersect([
            TimestampSchema,
            v.pipe(v.any(), v.description('Filter for jobs scheduled before a specified time.')),
          ]),
          ScheduledTimeAfter: v.intersect([
            TimestampSchema,
            v.pipe(v.any(), v.description('Filter for jobs scheduled after a specified time.')),
          ]),
          CreationTimeBefore: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description('A filter that returns only jobs created before a specified time.'),
            ),
          ]),
          CreationTimeAfter: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description('A filter that returns only jobs created after a specified time.'),
            ),
          ]),
          LastModifiedTimeBefore: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description('A filter that returns only jobs modified after a specified time.'),
            ),
          ]),
          LastModifiedTimeAfter: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description('A filter that returns only jobs modified before a specified time.'),
            ),
          ]),
          StatusEquals: v.intersect([
            ExecutionStatusSchema,
            v.pipe(
              v.any(),
              v.description('A filter that retrieves only jobs with a specific status.'),
            ),
          ]),
          MonitoringJobDefinitionName: v.intersect([
            MonitoringJobDefinitionNameSchema,
            v.pipe(
              v.any(),
              v.description(
                'Gets a list of the monitoring job runs of the specified monitoring job definitions.',
              ),
            ),
          ]),
          MonitoringTypeEquals: v.intersect([
            MonitoringTypeSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only the monitoring job runs of the specified monitoring type.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListMonitoringExecutionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
