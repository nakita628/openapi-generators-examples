import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
