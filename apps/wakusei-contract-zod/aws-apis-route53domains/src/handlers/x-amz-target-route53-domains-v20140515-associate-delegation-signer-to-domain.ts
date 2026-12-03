import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetRoute53DomainsV20140515AssociateDelegationSignerToDomain =
  os.postXAmzTargetRoute53DomainsV20140515AssociateDelegationSignerToDomain.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
