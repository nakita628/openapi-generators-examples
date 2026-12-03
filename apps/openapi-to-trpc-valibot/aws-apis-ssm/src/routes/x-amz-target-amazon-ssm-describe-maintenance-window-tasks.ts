import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DescribeMaintenanceWindowTasksResultSchema,
  MaintenanceWindowFilterListSchema,
  MaintenanceWindowIdSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeMaintenanceWindowTasksRouter = t.router({
  postXAmzTargetAmazonSSMDescribeMaintenanceWindowTasks: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        WindowId: v.intersect([
          MaintenanceWindowIdSchema,
          v.pipe(
            v.any(),
            v.description('The ID of the maintenance window whose tasks should be retrieved.'),
          ),
        ]),
        Filters: v.optional(
          v.intersect([
            MaintenanceWindowFilterListSchema,
            v.pipe(
              v.any(),
              v.description(
                'Optional filters used to narrow down the scope of the returned tasks. The supported filter keys are <code>WindowTaskId</code>, <code>TaskArn</code>, <code>Priority</code>, and <code>TaskType</code>.',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(DescribeMaintenanceWindowTasksResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
