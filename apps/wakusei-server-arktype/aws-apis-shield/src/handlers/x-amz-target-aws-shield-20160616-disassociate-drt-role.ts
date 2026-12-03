import { os } from '@orpc/server'
import { DisassociateDRTRoleRequestSchema, DisassociateDRTRoleResponseSchema } from '../components'

export const postXAmzTargetAWSShield20160616DisassociateDRTRole = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSShield_20160616.DisassociateDRTRole',
    description:
      "Removes the Shield Response Team's (SRT) access to your Amazon Web Services account.",
    successDescription: 'Success',
  })
  .input(DisassociateDRTRoleRequestSchema)
  .output(DisassociateDRTRoleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
