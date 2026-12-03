import { os } from '@orpc/server'
import * as z from 'zod'

export const patchAcceptCertificateTransferCertificateId = os
  .route({
    method: 'PATCH',
    path: '/accept-certificate-transfer/{certificateId}',
    description:
      '<p>Accepts a pending certificate transfer. The default state of the certificate is INACTIVE.</p> <p>To check for pending certificate transfers, call <a>ListCertificates</a> to enumerate your certificates.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">AcceptCertificateTransfer</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      certificateId: z
        .string()
        .regex(/(0x)?[a-fA-F0-9]+/)
        .length(64),
      setAsActive: z.stringbool().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
