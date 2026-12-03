import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          WindowId: v.intersect([
            MaintenanceWindowIdSchema,
            v.pipe(
              v.any(),
              v.description('The ID of the maintenance window to retrieve information about.'),
            ),
          ]),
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
          Filters: v.intersect([
            PatchOrchestratorFilterListSchema,
            v.pipe(
              v.any(),
              v.description(
                'Filters used to limit the range of results. For example, you can limit maintenance window executions to only those scheduled before or after a certain date and time.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(DescribeMaintenanceWindowScheduleResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
