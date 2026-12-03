import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetRoute53ResolverDeleteResolverRule =
  os.postXAmzTargetRoute53ResolverDeleteResolverRule.handler(async ({ input }) => { throw new Error('Not implemented') })
