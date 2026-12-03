import { os } from '@orpc/server'
import { UpdateKeyDescriptionRequestSchema } from '../components'

export const postXAmzTargetTrentServiceUpdateKeyDescription = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TrentService.UpdateKeyDescription',
    description:
      '<p>Updates the description of a KMS key. To see the description of a KMS key, use <a>DescribeKey</a>. </p> <p>The KMS key that you use for this operation must be in a compatible key state. For details, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/key-state.html">Key states of KMS keys</a> in the <i>Key Management Service Developer Guide</i>.</p> <p> <b>Cross-account use</b>: No. You cannot perform this operation on a KMS key in a different Amazon Web Services account. </p> <p> <b>Required permissions</b>: <a href="https://docs.aws.amazon.com/kms/latest/developerguide/kms-api-permissions-reference.html">kms:UpdateKeyDescription</a> (key policy)</p> <p> <b>Related operations</b> </p> <ul> <li> <p> <a>CreateKey</a> </p> </li> <li> <p> <a>DescribeKey</a> </p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(UpdateKeyDescriptionRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
