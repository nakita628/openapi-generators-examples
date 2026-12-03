import { os } from '@orpc/server'
import {
  ModifyBackupAttributesRequestSchema,
  ModifyBackupAttributesResponseSchema,
} from '../components'

export const postXAmzTargetBaldrApiServiceModifyBackupAttributes = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=BaldrApiService.ModifyBackupAttributes',
    description: 'Modifies attributes for AWS CloudHSM backup.',
    successDescription: 'Success',
  })
  .input(ModifyBackupAttributesRequestSchema)
  .output(ModifyBackupAttributesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
