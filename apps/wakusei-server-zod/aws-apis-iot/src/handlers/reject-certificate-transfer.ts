import { os } from '@orpc/server'
import * as z from 'zod'

export const patchRejectCertificateTransferCertificateId = os
  .route({
    method: 'PATCH',
    path: '/reject-certificate-transfer/{certificateId}',
    description:
      '<p>Rejects a pending certificate transfer. After IoT rejects a certificate transfer, the certificate status changes from <b>PENDING_TRANSFER</b> to <b>INACTIVE</b>.</p> <p>To check for pending certificate transfers, call <a>ListCertificates</a> to enumerate your certificates.</p> <p>This operation can only be called by the transfer destination. After it is called, the certificate will be returned to the source\'s account in the INACTIVE state.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">RejectCertificateTransfer</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      certificateId: z
        .string()
        .regex(/(0x)?[a-fA-F0-9]+/)
        .length(64),
      rejectReason: z
        .string()
        .regex(/[\s\S]*/)
        .max(128)
        .meta({ description: 'The reason the certificate transfer was rejected.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
