import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetRoute53ResolverDisassociateResolverQueryLogConfig =
  os.postXAmzTargetRoute53ResolverDisassociateResolverQueryLogConfig.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
