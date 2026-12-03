import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DescribeStorageVirtualMachinesResponseSchema,
  StorageVirtualMachineFiltersSchema,
  StorageVirtualMachineIdsSchema,
} from '../components'

export const postXAmzTargetAWSSimbaAPIServiceV20180301DescribeStorageVirtualMachines = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSSimbaAPIService_v20180301.DescribeStorageVirtualMachines',
    description:
      'Describes one or more Amazon FSx for NetApp ONTAP storage virtual machines (SVMs).',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      StorageVirtualMachineIds: v.optional(
        v.intersect([
          StorageVirtualMachineIdsSchema,
          v.pipe(v.any(), v.description('Enter the ID of one or more SVMs that you want to view.')),
        ]),
      ),
      Filters: v.optional(
        v.intersect([
          StorageVirtualMachineFiltersSchema,
          v.pipe(
            v.any(),
            v.description('Enter a filter name:value pair to view a select set of SVMs.'),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeStorageVirtualMachinesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
