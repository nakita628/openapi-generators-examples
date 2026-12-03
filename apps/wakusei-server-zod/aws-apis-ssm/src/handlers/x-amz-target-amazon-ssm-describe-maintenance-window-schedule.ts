import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DescribeMaintenanceWindowScheduleResultSchema,
  MaintenanceWindowIdSchema,
  MaintenanceWindowResourceTypeSchema,
  PatchOrchestratorFilterListSchema,
  TargetsSchema,
} from '../components'

export const postXAmzTargetAmazonSSMDescribeMaintenanceWindowSchedule = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowSchedule',
    description: 'Retrieves information about upcoming executions of a maintenance window.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      WindowId: z
        .intersection(
          MaintenanceWindowIdSchema,
          z
            .any()
            .meta({
              description: 'The ID of the maintenance window to retrieve information about.',
            }),
        )
        .exactOptional(),
      Targets: z
        .intersection(
          TargetsSchema,
          z
            .any()
            .meta({
              description: 'The managed node ID or key-value pair to retrieve information about.',
            }),
        )
        .exactOptional(),
      ResourceType: z
        .intersection(
          MaintenanceWindowResourceTypeSchema,
          z
            .any()
            .meta({
              description:
                'The type of resource you want to retrieve information about. For example, <code>INSTANCE</code>.',
            }),
        )
        .exactOptional(),
      Filters: z
        .intersection(
          PatchOrchestratorFilterListSchema,
          z
            .any()
            .meta({
              description:
                'Filters used to limit the range of results. For example, you can limit maintenance window executions to only those scheduled before or after a certain date and time.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeMaintenanceWindowScheduleResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
