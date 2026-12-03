import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const XAmzTargetSageMakerListMonitoringSchedulesRouter = t.router({
  postXAmzTargetSageMakerListMonitoringSchedules: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          EndpointName: v.intersect([
            EndpointNameSchema,
            v.pipe(v.any(), v.description('Name of a specific endpoint to fetch schedules for.')),
          ]),
          SortBy: v.intersect([
            MonitoringScheduleSortKeySchema,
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
          NameContains: v.intersect([
            NameContainsSchema,
            v.pipe(
              v.any(),
              v.description(
                'Filter for monitoring schedules whose name contains a specified string.',
              ),
            ),
          ]),
          CreationTimeBefore: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only monitoring schedules created before a specified time.',
              ),
            ),
          ]),
          CreationTimeAfter: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only monitoring schedules created after a specified time.',
              ),
            ),
          ]),
          LastModifiedTimeBefore: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only monitoring schedules modified before a specified time.',
              ),
            ),
          ]),
          LastModifiedTimeAfter: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only monitoring schedules modified after a specified time.',
              ),
            ),
          ]),
          StatusEquals: v.intersect([
            ScheduleStatusSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only monitoring schedules modified before a specified time.',
              ),
            ),
          ]),
          MonitoringJobDefinitionName: v.intersect([
            MonitoringJobDefinitionNameSchema,
            v.pipe(
              v.any(),
              v.description(
                'Gets a list of the monitoring schedules for the specified monitoring job definition.',
              ),
            ),
          ]),
          MonitoringTypeEquals: v.intersect([
            MonitoringTypeSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only the monitoring schedules for the specified monitoring type.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListMonitoringSchedulesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
