import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        MonitoringScheduleName: z
          .intersection(
            MonitoringScheduleNameSchema,
            z.any().meta({ description: 'Name of a specific schedule to fetch jobs for.' }),
          )
          .exactOptional(),
        EndpointName: z
          .intersection(
            EndpointNameSchema,
            z.any().meta({ description: 'Name of a specific endpoint to fetch jobs for.' }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            MonitoringExecutionSortKeySchema,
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
        ScheduledTimeBefore: z
          .intersection(
            TimestampSchema,
            z.any().meta({ description: 'Filter for jobs scheduled before a specified time.' }),
          )
          .exactOptional(),
        ScheduledTimeAfter: z
          .intersection(
            TimestampSchema,
            z.any().meta({ description: 'Filter for jobs scheduled after a specified time.' }),
          )
          .exactOptional(),
        CreationTimeBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description: 'A filter that returns only jobs created before a specified time.',
              }),
          )
          .exactOptional(),
        CreationTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description: 'A filter that returns only jobs created after a specified time.',
              }),
          )
          .exactOptional(),
        LastModifiedTimeBefore: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description: 'A filter that returns only jobs modified after a specified time.',
              }),
          )
          .exactOptional(),
        LastModifiedTimeAfter: z
          .intersection(
            TimestampSchema,
            z
              .any()
              .meta({
                description: 'A filter that returns only jobs modified before a specified time.',
              }),
          )
          .exactOptional(),
        StatusEquals: z
          .intersection(
            ExecutionStatusSchema,
            z
              .any()
              .meta({ description: 'A filter that retrieves only jobs with a specific status.' }),
          )
          .exactOptional(),
        MonitoringJobDefinitionName: z
          .intersection(
            MonitoringJobDefinitionNameSchema,
            z
              .any()
              .meta({
                description:
                  'Gets a list of the monitoring job runs of the specified monitoring job definitions.',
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
                  'A filter that returns only the monitoring job runs of the specified monitoring type.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListMonitoringExecutionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
