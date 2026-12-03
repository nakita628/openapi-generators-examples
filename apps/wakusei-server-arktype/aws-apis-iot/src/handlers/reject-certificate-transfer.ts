import { os } from '@orpc/server'
import { type } from 'arktype'

export const patchRejectCertificateTransferCertificateId = os
  .route({
    method: 'PATCH',
    path: '/reject-certificate-transfer/{certificateId}',
    description:
      '<p>Rejects a pending certificate transfer. After IoT rejects a certificate transfer, the certificate status changes from <b>PENDING_TRANSFER</b> to <b>INACTIVE</b>.</p> <p>To check for pending certificate transfers, call <a>ListCertificates</a> to enumerate your certificates.</p> <p>This operation can only be called by the transfer destination. After it is called, the certificate will be returned to the source\'s account in the INACTIVE state.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">RejectCertificateTransfer</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      certificateId: type('string')
        .and(/(0x)?[a-fA-F0-9]+/)
        .narrow((data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters')),
      'rejectReason?': type('string')
        .and(/[\s\S]*/)
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The reason the certificate transfer was rejected.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
