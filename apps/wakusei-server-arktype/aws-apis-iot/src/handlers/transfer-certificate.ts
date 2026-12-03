import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      certificateId: type('string')
        .and(/(0x)?[a-fA-F0-9]+/)
        .narrow((data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters')),
      targetAwsAccount: type('string')
        .and(/[0-9]+/)
        .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
      'transferMessage?': type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The transfer message.'),
    }),
  )
  .output(TransferCertificateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
