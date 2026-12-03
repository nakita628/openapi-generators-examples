import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeMaintenanceWindowExecutionTaskInvocationsResultSchema,
  MaintenanceWindowExecutionIdSchema,
  MaintenanceWindowExecutionTaskIdSchema,
  MaintenanceWindowFilterListSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionTaskInvocationsRouter = t.router({
  postXAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionTaskInvocations: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        WindowExecutionId: z.intersection(
          MaintenanceWindowExecutionIdSchema,
          z
            .any()
            .meta({
              description: 'The ID of the maintenance window execution the task is part of.',
            }),
        ),
        TaskId: z.intersection(
          MaintenanceWindowExecutionTaskIdSchema,
          z
            .any()
            .meta({
              description:
                'The ID of the specific task in the maintenance window task that should be retrieved.',
            }),
        ),
        Filters: z
          .intersection(
            MaintenanceWindowFilterListSchema,
            z
              .any()
              .meta({
                description:
                  'Optional filters used to scope down the returned task invocations. The supported filter key is <code>STATUS</code> with the corresponding values <code>PENDING</code>, <code>IN_PROGRESS</code>, <code>SUCCESS</code>, <code>FAILED</code>, <code>TIMED_OUT</code>, <code>CANCELLING</code>, and <code>CANCELLED</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeMaintenanceWindowExecutionTaskInvocationsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
