import { os } from '@orpc/server'
import * as z from 'zod'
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
