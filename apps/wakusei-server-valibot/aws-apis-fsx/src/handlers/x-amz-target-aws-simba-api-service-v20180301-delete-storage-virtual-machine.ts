import { os } from '@orpc/server'
import {
  DeleteStorageVirtualMachineRequestSchema,
  DeleteStorageVirtualMachineResponseSchema,
} from '../components'

export const postXAmzTargetAWSSimbaAPIServiceV20180301DeleteStorageVirtualMachine = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSSimbaAPIService_v20180301.DeleteStorageVirtualMachine',
    description:
      'Deletes an existing Amazon FSx for ONTAP storage virtual machine (SVM). Prior to deleting an SVM, you must delete all non-root volumes in the SVM, otherwise the operation will fail.',
    successDescription: 'Success',
  })
  .input(DeleteStorageVirtualMachineRequestSchema)
  .output(DeleteStorageVirtualMachineResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
