import { os } from '@orpc/server'
import { UpdateAgreementRequestSchema, UpdateAgreementResponseSchema } from '../components'

export const postXAmzTargetTransferServiceUpdateAgreement = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.UpdateAgreement',
    description:
      'Updates some of the parameters for an existing agreement. Provide the <code>AgreementId</code> and the <code>ServerId</code> for the agreement that you want to update, along with the new values for the parameters to update.',
    successDescription: 'Success',
  })
  .input(UpdateAgreementRequestSchema)
  .output(UpdateAgreementResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
