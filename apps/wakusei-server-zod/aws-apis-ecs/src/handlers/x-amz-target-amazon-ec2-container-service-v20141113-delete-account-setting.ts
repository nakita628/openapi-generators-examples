import { os } from '@orpc/server'
import {
  DeleteAccountSettingRequestSchema,
  DeleteAccountSettingResponseSchema,
} from '../components'

export const postXAmzTargetAmazonEC2ContainerServiceV20141113DeleteAccountSetting = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.DeleteAccountSetting',
    description:
      'Disables an account setting for a specified user, role, or the root user for an account.',
    successDescription: 'Success',
  })
  .input(DeleteAccountSettingRequestSchema)
  .output(DeleteAccountSettingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
