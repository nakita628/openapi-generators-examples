import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DescribeMaintenanceWindowTargetsResultSchema,
  MaintenanceWindowFilterListSchema,
  MaintenanceWindowIdSchema,
} from '../components'

export const postXAmzTargetAmazonSSMDescribeMaintenanceWindowTargets = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowTargets',
    description: 'Lists the targets registered with the maintenance window.',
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
            description: 'The ID of the maintenance window whose targets should be retrieved.',
          }),
      ),
      Filters: z
        .intersection(
          MaintenanceWindowFilterListSchema,
          z
            .any()
            .meta({
              description:
                'Optional filters that can be used to narrow down the scope of the returned window targets. The supported filter keys are <code>Type</code>, <code>WindowTargetId</code>, and <code>OwnerInformation</code>.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeMaintenanceWindowTargetsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
