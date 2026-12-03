import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetRoute53DomainsV20140515ResendContactReachabilityEmail =
  os.postXAmzTargetRoute53DomainsV20140515ResendContactReachabilityEmail.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
