import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeMaintenanceWindowsForTargetResultSchema,
  MaintenanceWindowResourceTypeSchema,
  TargetsSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeMaintenanceWindowsForTargetRouter = t.router({
  postXAmzTargetAmazonSSMDescribeMaintenanceWindowsForTarget: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
