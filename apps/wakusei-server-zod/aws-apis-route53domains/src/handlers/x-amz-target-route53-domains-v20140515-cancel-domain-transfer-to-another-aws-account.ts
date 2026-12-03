import { os } from '@orpc/server'
import {
  CancelDomainTransferToAnotherAwsAccountRequestSchema,
  CancelDomainTransferToAnotherAwsAccountResponseSchema,
} from '../components'

export const postXAmzTargetRoute53DomainsV20140515CancelDomainTransferToAnotherAwsAccount = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Domains_v20140515.CancelDomainTransferToAnotherAwsAccount',
    description:
      '<p>Cancels the transfer of a domain from the current Amazon Web Services account to another Amazon Web Services account. You initiate a transfer betweenAmazon Web Services accounts using <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_TransferDomainToAnotherAwsAccount.html">TransferDomainToAnotherAwsAccount</a>. </p> <important> <p>You must cancel the transfer before the other Amazon Web Services account accepts the transfer using <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_AcceptDomainTransferFromAnotherAwsAccount.html">AcceptDomainTransferFromAnotherAwsAccount</a>.</p> </important> <p>Use either <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_ListOperations.html">ListOperations</a> or <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a> to determine whether the operation succeeded. <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a> provides additional information, for example, <code>Domain Transfer from Aws Account 111122223333 has been cancelled</code>. </p>',
    successDescription: 'Success',
  })
  .input(CancelDomainTransferToAnotherAwsAccountRequestSchema)
  .output(CancelDomainTransferToAnotherAwsAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
