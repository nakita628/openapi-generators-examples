import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetRoute53ResolverGetResolverQueryLogConfigAssociation =
  os.postXAmzTargetRoute53ResolverGetResolverQueryLogConfigAssociation.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
