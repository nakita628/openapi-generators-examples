import { os } from '@orpc/server'
import { ModifyLunaClientRequestSchema, ModifyLunaClientResponseSchema } from '../components'

export const postXAmzTargetCloudHsmFrontendServiceModifyLunaClient = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CloudHsmFrontendService.ModifyLunaClient',
    description:
      '<p>This is documentation for <b>AWS CloudHSM Classic</b>. For more information, see <a href="http://aws.amazon.com/cloudhsm/faqs-classic/">AWS CloudHSM Classic FAQs</a>, the <a href="https://docs.aws.amazon.com/cloudhsm/classic/userguide/">AWS CloudHSM Classic User Guide</a>, and the <a href="https://docs.aws.amazon.com/cloudhsm/classic/APIReference/">AWS CloudHSM Classic API Reference</a>.</p> <p> <b>For information about the current version of AWS CloudHSM</b>, see <a href="http://aws.amazon.com/cloudhsm/">AWS CloudHSM</a>, the <a href="https://docs.aws.amazon.com/cloudhsm/latest/userguide/">AWS CloudHSM User Guide</a>, and the <a href="https://docs.aws.amazon.com/cloudhsm/latest/APIReference/">AWS CloudHSM API Reference</a>.</p> <p>Modifies the certificate used by the client.</p> <p>This action can potentially start a workflow to install the new certificate on the client\'s HSMs.</p>',
    successDescription: 'Success',
  })
  .input(ModifyLunaClientRequestSchema)
  .output(ModifyLunaClientResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
