import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'StorageVirtualMachineIds?': type(StorageVirtualMachineIdsSchema).and(
        type('unknown').describe('Enter the ID of one or more SVMs that you want to view.'),
      ),
      'Filters?': type(StorageVirtualMachineFiltersSchema).and(
        type('unknown').describe('Enter a filter name:value pair to view a select set of SVMs.'),
      ),
    }),
  )
  .output(DescribeStorageVirtualMachinesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
