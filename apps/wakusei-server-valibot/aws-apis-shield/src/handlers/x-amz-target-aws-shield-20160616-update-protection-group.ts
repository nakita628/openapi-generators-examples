import { os } from '@orpc/server'
import {
  UpdateProtectionGroupRequestSchema,
  UpdateProtectionGroupResponseSchema,
} from '../components'

export const postXAmzTargetAWSShield20160616UpdateProtectionGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSShield_20160616.UpdateProtectionGroup',
    description:
      'Updates an existing protection group. A protection group is a grouping of protected resources so they can be handled as a collective. This resource grouping improves the accuracy of detection and reduces false positives. ',
    successDescription: 'Success',
  })
  .input(UpdateProtectionGroupRequestSchema)
  .output(UpdateProtectionGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
