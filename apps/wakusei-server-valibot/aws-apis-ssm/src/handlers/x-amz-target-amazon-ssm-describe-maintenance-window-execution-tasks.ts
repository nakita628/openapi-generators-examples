import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DescribeMaintenanceWindowExecutionTasksResultSchema,
  MaintenanceWindowExecutionIdSchema,
  MaintenanceWindowFilterListSchema,
} from '../components'

export const postXAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionTasks = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTasks',
    description: 'For a given maintenance window execution, lists the tasks that were run.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      WindowExecutionId: v.intersect([
        MaintenanceWindowExecutionIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID of the maintenance window execution whose task executions should be retrieved.',
          ),
        ),
      ]),
      Filters: v.optional(
        v.intersect([
          MaintenanceWindowFilterListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Optional filters used to scope down the returned tasks. The supported filter key is <code>STATUS</code> with the corresponding values <code>PENDING</code>, <code>IN_PROGRESS</code>, <code>SUCCESS</code>, <code>FAILED</code>, <code>TIMED_OUT</code>, <code>CANCELLING</code>, and <code>CANCELLED</code>.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeMaintenanceWindowExecutionTasksResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
