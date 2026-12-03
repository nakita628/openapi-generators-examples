import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetRoute53ResolverUpdateResolverConfig =
  os.postXAmzTargetRoute53ResolverUpdateResolverConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
