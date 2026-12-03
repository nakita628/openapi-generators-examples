import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetRoute53DomainsV20140515ResendOperationAuthorization =
  os.postXAmzTargetRoute53DomainsV20140515ResendOperationAuthorization.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
