import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const XAmzTargetSageMakerListMonitoringAlertHistoryRouter = t.router({
  postXAmzTargetSageMakerListMonitoringAlertHistory: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          MonitoringScheduleName: v.intersect([
            MonitoringScheduleNameSchema,
            v.pipe(v.any(), v.description('The name of a monitoring schedule.')),
          ]),
          MonitoringAlertName: v.intersect([
            MonitoringAlertNameSchema,
            v.pipe(v.any(), v.description('The name of a monitoring alert.')),
          ]),
          SortBy: v.intersect([
            MonitoringAlertHistorySortKeySchema,
            v.pipe(
              v.any(),
              v.description(
                'The field used to sort results. The default is <code>CreationTime</code>.',
              ),
            ),
          ]),
          SortOrder: v.intersect([
            SortOrderSchema,
            v.pipe(
              v.any(),
              v.description(
                'The sort order, whether <code>Ascending</code> or <code>Descending</code>, of the alert history. The default is <code>Descending</code>.',
              ),
            ),
          ]),
          CreationTimeBefore: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only alerts created on or before the specified time.',
              ),
            ),
          ]),
          CreationTimeAfter: v.intersect([
            TimestampSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter that returns only alerts created on or after the specified time.',
              ),
            ),
          ]),
          StatusEquals: v.intersect([
            MonitoringAlertStatusSchema,
            v.pipe(
              v.any(),
              v.description('A filter that retrieves only alerts with a specific status.'),
            ),
          ]),
        }),
      ),
    )
    .output(ListMonitoringAlertHistoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
