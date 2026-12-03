import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetRoute53ResolverGetResolverConfig =
  os.postXAmzTargetRoute53ResolverGetResolverConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
