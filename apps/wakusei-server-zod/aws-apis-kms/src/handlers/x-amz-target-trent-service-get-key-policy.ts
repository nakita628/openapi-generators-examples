import { os } from '@orpc/server'
import { GetKeyPolicyRequestSchema, GetKeyPolicyResponseSchema } from '../components'

export const postXAmzTargetTrentServiceGetKeyPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TrentService.GetKeyPolicy',
    description:
      '<p>Gets a key policy attached to the specified KMS key.</p> <p> <b>Cross-account use</b>: No. You cannot perform this operation on a KMS key in a different Amazon Web Services account.</p> <p> <b>Required permissions</b>: <a href="https://docs.aws.amazon.com/kms/latest/developerguide/kms-api-permissions-reference.html">kms:GetKeyPolicy</a> (key policy)</p> <p> <b>Related operations</b>: <a>PutKeyPolicy</a> </p>',
    successDescription: 'Success',
  })
  .input(GetKeyPolicyRequestSchema)
  .output(GetKeyPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
