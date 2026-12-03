import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetRoute53DomainsV20140515CancelDomainTransferToAnotherAwsAccount =
  os.postXAmzTargetRoute53DomainsV20140515CancelDomainTransferToAnotherAwsAccount.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
