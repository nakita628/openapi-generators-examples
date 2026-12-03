import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Targets: v.intersect([
        TargetsSchema,
        v.pipe(
          v.any(),
          v.description('The managed node ID or key-value pair to retrieve information about.'),
        ),
      ]),
      ResourceType: v.intersect([
        MaintenanceWindowResourceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of resource you want to retrieve information about. For example, <code>INSTANCE</code>.',
          ),
        ),
      ]),
    }),
  )
  .output(DescribeMaintenanceWindowsForTargetResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
