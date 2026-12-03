import { os } from '@orpc/server'
import * as v from 'valibot'

export const patchCancelCertificateTransferCertificateId = os
  .route({
    method: 'PATCH',
    path: '/cancel-certificate-transfer/{certificateId}',
    description:
      '<p>Cancels a pending transfer for the specified certificate.</p> <p> <b>Note</b> Only the transfer source account can use this operation to cancel a transfer. (Transfer destinations can use <a>RejectCertificateTransfer</a> instead.) After transfer, IoT returns the certificate to the source account in the INACTIVE state. After the destination account has accepted the transfer, the transfer cannot be cancelled.</p> <p>After a certificate transfer is cancelled, the status of the certificate changes from PENDING_TRANSFER to INACTIVE.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CancelCertificateTransfer</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({ certificateId: v.pipe(v.string(), v.regex(/(0x)?[a-fA-F0-9]+/), v.codePoints(64)) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
