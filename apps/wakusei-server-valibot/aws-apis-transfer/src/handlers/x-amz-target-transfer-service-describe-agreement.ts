import { os } from '@orpc/server'
import { DescribeAgreementRequestSchema, DescribeAgreementResponseSchema } from '../components'

export const postXAmzTargetTransferServiceDescribeAgreement = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.DescribeAgreement',
    description: "Describes the agreement that's identified by the <code>AgreementId</code>.",
    successDescription: 'Success',
  })
  .input(DescribeAgreementRequestSchema)
  .output(DescribeAgreementResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
