import { os } from '@orpc/server'
import { EnableKeyRequestSchema } from '../components'

export const postXAmzTargetTrentServiceEnableKey = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TrentService.EnableKey',
    description:
      '<p>Sets the key state of a KMS key to enabled. This allows you to use the KMS key for <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#cryptographic-operations">cryptographic operations</a>. </p> <p>The KMS key that you use for this operation must be in a compatible key state. For details, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/key-state.html">Key states of KMS keys</a> in the <i>Key Management Service Developer Guide</i>.</p> <p> <b>Cross-account use</b>: No. You cannot perform this operation on a KMS key in a different Amazon Web Services account.</p> <p> <b>Required permissions</b>: <a href="https://docs.aws.amazon.com/kms/latest/developerguide/kms-api-permissions-reference.html">kms:EnableKey</a> (key policy)</p> <p> <b>Related operations</b>: <a>DisableKey</a> </p>',
    successDescription: 'Success',
  })
  .input(EnableKeyRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
