import { os } from '@orpc/server'
import { DeleteAgreementRequestSchema } from '../components'

export const postXAmzTargetTransferServiceDeleteAgreement = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.DeleteAgreement',
    description: "Delete the agreement that's specified in the provided <code>AgreementId</code>.",
    successDescription: 'Success',
  })
  .input(DeleteAgreementRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
