import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetRoute53ResolverUpdateResolverRule =
  os.postXAmzTargetRoute53ResolverUpdateResolverRule.handler(async ({ input }) => { throw new Error('Not implemented') })
