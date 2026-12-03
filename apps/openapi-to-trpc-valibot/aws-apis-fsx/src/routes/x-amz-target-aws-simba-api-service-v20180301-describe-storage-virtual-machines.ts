import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DescribeStorageVirtualMachinesResponseSchema,
  StorageVirtualMachineFiltersSchema,
  StorageVirtualMachineIdsSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301DescribeStorageVirtualMachinesRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301DescribeStorageVirtualMachines: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          StorageVirtualMachineIds: v.intersect([
            StorageVirtualMachineIdsSchema,
            v.pipe(
              v.any(),
              v.description('Enter the ID of one or more SVMs that you want to view.'),
            ),
          ]),
          Filters: v.intersect([
            StorageVirtualMachineFiltersSchema,
            v.pipe(
              v.any(),
              v.description('Enter a filter name:value pair to view a select set of SVMs.'),
            ),
          ]),
        }),
      ),
    )
    .output(DescribeStorageVirtualMachinesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
