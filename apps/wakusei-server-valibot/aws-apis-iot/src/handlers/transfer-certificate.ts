import { os } from '@orpc/server'
import * as v from 'valibot'
import { TransferCertificateResponseSchema } from '../components'

export const patchTransferCertificateCertificateIdTargetAwsAccount = os
  .route({
    method: 'PATCH',
    path: '/transfer-certificate/{certificateId}#targetAwsAccount',
    description:
      '<p>Transfers the specified certificate to the specified Amazon Web Services account.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">TransferCertificate</a> action.</p> <p>You can cancel the transfer until it is acknowledged by the recipient.</p> <p>No notification is sent to the transfer destination\'s account. It is up to the caller to notify the transfer target.</p> <p>The certificate being transferred must not be in the ACTIVE state. You can use the <a>UpdateCertificate</a> action to deactivate it.</p> <p>The certificate must not have any policies attached to it. You can use the <a>DetachPolicy</a> action to detach them.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      certificateId: v.pipe(v.string(), v.regex(/(0x)?[a-fA-F0-9]+/), v.codePoints(64)),
      targetAwsAccount: v.pipe(v.string(), v.regex(/[0-9]+/), v.codePoints(12)),
      transferMessage: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[\s\S]*/), v.maxCodePoints(128)),
          v.description('The transfer message.'),
        ),
      ),
    }),
  )
  .output(TransferCertificateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
