import { os } from '@orpc/server'
import {
  RejectDomainTransferFromAnotherAwsAccountRequestSchema,
  RejectDomainTransferFromAnotherAwsAccountResponseSchema,
} from '../components'

export const postXAmzTargetRoute53DomainsV20140515RejectDomainTransferFromAnotherAwsAccount = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Route53Domains_v20140515.RejectDomainTransferFromAnotherAwsAccount',
    description:
      '<p>Rejects the transfer of a domain from another Amazon Web Services account to the current Amazon Web Services account. You initiate a transfer betweenAmazon Web Services accounts using <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_TransferDomainToAnotherAwsAccount.html">TransferDomainToAnotherAwsAccount</a>. </p> <p>Use either <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_ListOperations.html">ListOperations</a> or <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a> to determine whether the operation succeeded. <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a> provides additional information, for example, <code>Domain Transfer from Aws Account 111122223333 has been cancelled</code>. </p>',
    successDescription: 'Success',
  })
  .input(RejectDomainTransferFromAnotherAwsAccountRequestSchema)
  .output(RejectDomainTransferFromAnotherAwsAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
