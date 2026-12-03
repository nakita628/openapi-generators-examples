import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DescribeMaintenanceWindowExecutionTaskInvocationsResultSchema,
  MaintenanceWindowExecutionIdSchema,
  MaintenanceWindowExecutionTaskIdSchema,
  MaintenanceWindowFilterListSchema,
} from '../components'

export const postXAmzTargetAmazonSSMDescribeMaintenanceWindowExecutionTaskInvocations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowExecutionTaskInvocations',
    description:
      'Retrieves the individual task executions (one per target) for a particular task run as part of a maintenance window execution.',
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
          .meta({ description: 'The ID of the maintenance window execution the task is part of.' }),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
