import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetRoute53ResolverUpdateResolverDnssecConfig =
  os.postXAmzTargetRoute53ResolverUpdateResolverDnssecConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
