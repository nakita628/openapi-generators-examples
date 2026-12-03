import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeMaintenanceWindowTasksResultSchema,
  MaintenanceWindowFilterListSchema,
  MaintenanceWindowIdSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeMaintenanceWindowTasksRouter = t.router({
  postXAmzTargetAmazonSSMDescribeMaintenanceWindowTasks: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        WindowId: z.intersection(
          MaintenanceWindowIdSchema,
          z
            .any()
            .meta({
              description: 'The ID of the maintenance window whose tasks should be retrieved.',
            }),
        ),
        Filters: z
          .intersection(
            MaintenanceWindowFilterListSchema,
            z
              .any()
              .meta({
                description:
                  'Optional filters used to narrow down the scope of the returned tasks. The supported filter keys are <code>WindowTaskId</code>, <code>TaskArn</code>, <code>Priority</code>, and <code>TaskType</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeMaintenanceWindowTasksResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
