import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeMaintenanceWindowsResultSchema,
  MaintenanceWindowFilterListSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeMaintenanceWindowsRouter = t.router({
  postXAmzTargetAmazonSSMDescribeMaintenanceWindows: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            MaintenanceWindowFilterListSchema,
            z
              .any()
              .meta({
                description:
                  'Optional filters used to narrow down the scope of the returned maintenance windows. Supported filter keys are <code>Name</code> and <code>Enabled</code>. For example, <code>Name=MyMaintenanceWindow</code> and <code>Enabled=True</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeMaintenanceWindowsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
