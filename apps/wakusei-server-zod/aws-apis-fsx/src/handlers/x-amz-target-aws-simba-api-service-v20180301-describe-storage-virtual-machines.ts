import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      StorageVirtualMachineIds: z
        .intersection(
          StorageVirtualMachineIdsSchema,
          z.any().meta({ description: 'Enter the ID of one or more SVMs that you want to view.' }),
        )
        .exactOptional(),
      Filters: z
        .intersection(
          StorageVirtualMachineFiltersSchema,
          z
            .any()
            .meta({ description: 'Enter a filter name:value pair to view a select set of SVMs.' }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeStorageVirtualMachinesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
