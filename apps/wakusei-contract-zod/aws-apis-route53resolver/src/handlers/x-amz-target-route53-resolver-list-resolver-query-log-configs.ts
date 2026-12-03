import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetRoute53ResolverListResolverQueryLogConfigs =
  os.postXAmzTargetRoute53ResolverListResolverQueryLogConfigs.handler(async ({ input }) => { throw new Error('Not implemented') })
