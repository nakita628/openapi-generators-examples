import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeStorageVirtualMachinesResponseSchema,
  StorageVirtualMachineFiltersSchema,
  StorageVirtualMachineIdsSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301DescribeStorageVirtualMachinesRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301DescribeStorageVirtualMachines: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        StorageVirtualMachineIds: z
          .intersection(
            StorageVirtualMachineIdsSchema,
            z
              .any()
              .meta({ description: 'Enter the ID of one or more SVMs that you want to view.' }),
          )
          .exactOptional(),
        Filters: z
          .intersection(
            StorageVirtualMachineFiltersSchema,
            z
              .any()
              .meta({
                description: 'Enter a filter name:value pair to view a select set of SVMs.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeStorageVirtualMachinesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
