import { os } from '@orpc/server'
import { CreateAgreementRequestSchema, CreateAgreementResponseSchema } from '../components'

export const postXAmzTargetTransferServiceCreateAgreement = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.CreateAgreement',
    description:
      '<p>Creates an agreement. An agreement is a bilateral trading partner agreement, or partnership, between an Transfer Family server and an AS2 process. The agreement defines the file and message transfer relationship between the server and the AS2 process. To define an agreement, Transfer Family combines a server, local profile, partner profile, certificate, and other attributes.</p> <p>The partner is identified with the <code>PartnerProfileId</code>, and the AS2 process is identified with the <code>LocalProfileId</code>.</p>',
    successDescription: 'Success',
  })
  .input(CreateAgreementRequestSchema)
  .output(CreateAgreementResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
