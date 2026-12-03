import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetRoute53ResolverGetResolverDnssecConfig =
  os.postXAmzTargetRoute53ResolverGetResolverDnssecConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
