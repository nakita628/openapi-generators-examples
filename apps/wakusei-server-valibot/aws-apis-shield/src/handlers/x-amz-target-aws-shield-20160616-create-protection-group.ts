import { os } from '@orpc/server'
import {
  CreateProtectionGroupRequestSchema,
  CreateProtectionGroupResponseSchema,
} from '../components'

export const postXAmzTargetAWSShield20160616CreateProtectionGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSShield_20160616.CreateProtectionGroup',
    description:
      'Creates a grouping of protected resources so they can be handled as a collective. This resource grouping improves the accuracy of detection and reduces false positives. ',
    successDescription: 'Success',
  })
  .input(CreateProtectionGroupRequestSchema)
  .output(CreateProtectionGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
