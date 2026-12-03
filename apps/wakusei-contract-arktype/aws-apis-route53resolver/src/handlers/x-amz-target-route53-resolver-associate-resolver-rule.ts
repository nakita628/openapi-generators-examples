import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetRoute53ResolverAssociateResolverRule =
  os.postXAmzTargetRoute53ResolverAssociateResolverRule.handler(async ({ input }) => { throw new Error('Not implemented') })
