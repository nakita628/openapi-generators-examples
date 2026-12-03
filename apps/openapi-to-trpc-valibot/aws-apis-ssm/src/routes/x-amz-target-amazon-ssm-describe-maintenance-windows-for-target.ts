import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DescribeMaintenanceWindowsForTargetResultSchema,
  MaintenanceWindowResourceTypeSchema,
  TargetsSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeMaintenanceWindowsForTargetRouter = t.router({
  postXAmzTargetAmazonSSMDescribeMaintenanceWindowsForTarget: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
