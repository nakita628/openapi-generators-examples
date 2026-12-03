import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetRoute53AutoNamingV20170314UpdatePublicDnsNamespace =
  os.postXAmzTargetRoute53AutoNamingV20170314UpdatePublicDnsNamespace.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
