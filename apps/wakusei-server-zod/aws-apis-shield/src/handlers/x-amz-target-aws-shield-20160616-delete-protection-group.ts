import { os } from '@orpc/server'
import {
  DeleteProtectionGroupRequestSchema,
  DeleteProtectionGroupResponseSchema,
} from '../components'

export const postXAmzTargetAWSShield20160616DeleteProtectionGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSShield_20160616.DeleteProtectionGroup',
    description: 'Removes the specified protection group.',
    successDescription: 'Success',
  })
  .input(DeleteProtectionGroupRequestSchema)
  .output(DeleteProtectionGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
