import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeMaintenanceWindowScheduleResultSchema,
  MaintenanceWindowIdSchema,
  MaintenanceWindowResourceTypeSchema,
  PatchOrchestratorFilterListSchema,
  TargetsSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeMaintenanceWindowScheduleRouter = t.router({
  postXAmzTargetAmazonSSMDescribeMaintenanceWindowSchedule: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
