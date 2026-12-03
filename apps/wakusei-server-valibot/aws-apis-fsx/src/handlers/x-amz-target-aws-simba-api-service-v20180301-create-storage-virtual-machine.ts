import { os } from '@orpc/server'
import {
  CreateStorageVirtualMachineRequestSchema,
  CreateStorageVirtualMachineResponseSchema,
} from '../components'

export const postXAmzTargetAWSSimbaAPIServiceV20180301CreateStorageVirtualMachine = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSSimbaAPIService_v20180301.CreateStorageVirtualMachine',
    description: 'Creates a storage virtual machine (SVM) for an Amazon FSx for ONTAP file system.',
    successDescription: 'Success',
  })
  .input(CreateStorageVirtualMachineRequestSchema)
  .output(CreateStorageVirtualMachineResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
