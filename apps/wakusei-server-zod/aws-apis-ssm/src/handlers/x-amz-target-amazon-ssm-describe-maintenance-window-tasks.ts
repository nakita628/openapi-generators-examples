import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DescribeMaintenanceWindowTasksResultSchema,
  MaintenanceWindowFilterListSchema,
  MaintenanceWindowIdSchema,
} from '../components'

export const postXAmzTargetAmazonSSMDescribeMaintenanceWindowTasks = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowTasks',
    description:
      "<p>Lists the tasks in a maintenance window.</p> <note> <p>For maintenance window tasks without a specified target, you can't supply values for <code>--max-errors</code> and <code>--max-concurrency</code>. Instead, the system inserts a placeholder value of <code>1</code>, which may be reported in the response to this command. These values don't affect the running of your task and can be ignored.</p> </note>",
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
