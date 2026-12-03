import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeMaintenanceWindowExecutionTasksResultSchema,
  MaintenanceWindowExecutionIdSchema,
  MaintenanceWindowFilterListSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionTasksRouter = t.router({
  postXAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionTasks: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        WindowExecutionId: z.intersection(
          MaintenanceWindowExecutionIdSchema,
          z
            .any()
            .meta({
              description:
                'The ID of the maintenance window execution whose task executions should be retrieved.',
            }),
        ),
        Filters: z
          .intersection(
            MaintenanceWindowFilterListSchema,
            z
              .any()
              .meta({
                description:
                  'Optional filters used to scope down the returned tasks. The supported filter key is <code>STATUS</code> with the corresponding values <code>PENDING</code>, <code>IN_PROGRESS</code>, <code>SUCCESS</code>, <code>FAILED</code>, <code>TIMED_OUT</code>, <code>CANCELLING</code>, and <code>CANCELLED</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeMaintenanceWindowExecutionTasksResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
