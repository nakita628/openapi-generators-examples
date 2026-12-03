import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeMaintenanceWindowTargetsResultSchema,
  MaintenanceWindowFilterListSchema,
  MaintenanceWindowIdSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeMaintenanceWindowTargetsRouter = t.router({
  postXAmzTargetAmazonSSMDescribeMaintenanceWindowTargets: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
