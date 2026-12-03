import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DescribeMaintenanceWindowsForTargetResultSchema,
  MaintenanceWindowResourceTypeSchema,
  TargetsSchema,
} from '../components'

export const postXAmzTargetAmazonSSMDescribeMaintenanceWindowsForTarget = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowsForTarget',
    description:
      'Retrieves information about the maintenance window targets or tasks that a managed node is associated with.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Targets: z.intersection(
        TargetsSchema,
        z
          .any()
          .meta({
            description: 'The managed node ID or key-value pair to retrieve information about.',
          }),
      ),
      ResourceType: z.intersection(
        MaintenanceWindowResourceTypeSchema,
        z
          .any()
          .meta({
            description:
              'The type of resource you want to retrieve information about. For example, <code>INSTANCE</code>.',
          }),
      ),
    }),
  )
  .output(DescribeMaintenanceWindowsForTargetResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
