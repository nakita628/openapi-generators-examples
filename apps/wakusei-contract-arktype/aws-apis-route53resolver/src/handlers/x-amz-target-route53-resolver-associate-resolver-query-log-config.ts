import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetRoute53ResolverAssociateResolverQueryLogConfig =
  os.postXAmzTargetRoute53ResolverAssociateResolverQueryLogConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
