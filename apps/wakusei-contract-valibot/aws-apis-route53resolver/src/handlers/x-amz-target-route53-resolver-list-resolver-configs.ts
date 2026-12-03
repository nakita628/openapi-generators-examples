import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetRoute53ResolverListResolverConfigs =
  os.postXAmzTargetRoute53ResolverListResolverConfigs.handler(async ({ input }) => { throw new Error('Not implemented') })
