import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      Targets: type(TargetsSchema).and(
        type('unknown').describe(
          'The managed node ID or key-value pair to retrieve information about.',
        ),
      ),
      ResourceType: type(MaintenanceWindowResourceTypeSchema).and(
        type('unknown').describe(
          'The type of resource you want to retrieve information about. For example, <code>INSTANCE</code>.',
        ),
      ),
    }),
  )
  .output(DescribeMaintenanceWindowsForTargetResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
