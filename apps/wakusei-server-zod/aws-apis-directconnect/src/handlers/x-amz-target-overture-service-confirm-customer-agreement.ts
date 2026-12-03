import { os } from '@orpc/server'
import {
  ConfirmCustomerAgreementRequestSchema,
  ConfirmCustomerAgreementResponseSchema,
} from '../components'

export const postXAmzTargetOvertureServiceConfirmCustomerAgreement = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OvertureService.ConfirmCustomerAgreement',
    description:
      ' The confirmation of the terms of agreement when creating the connection/link aggregation group (LAG). ',
    successDescription: 'Success',
  })
  .input(ConfirmCustomerAgreementRequestSchema)
  .output(ConfirmCustomerAgreementResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
