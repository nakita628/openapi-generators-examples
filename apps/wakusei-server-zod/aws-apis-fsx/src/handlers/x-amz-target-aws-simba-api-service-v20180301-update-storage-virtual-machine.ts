import { os } from '@orpc/server'
import {
  UpdateStorageVirtualMachineRequestSchema,
  UpdateStorageVirtualMachineResponseSchema,
} from '../components'

export const postXAmzTargetAWSSimbaAPIServiceV20180301UpdateStorageVirtualMachine = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSSimbaAPIService_v20180301.UpdateStorageVirtualMachine',
    description: 'Updates an Amazon FSx for ONTAP storage virtual machine (SVM).',
    successDescription: 'Success',
  })
  .input(UpdateStorageVirtualMachineRequestSchema)
  .output(UpdateStorageVirtualMachineResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
