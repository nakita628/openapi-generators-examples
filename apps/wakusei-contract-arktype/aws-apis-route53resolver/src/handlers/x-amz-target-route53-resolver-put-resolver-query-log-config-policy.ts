import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetRoute53ResolverPutResolverQueryLogConfigPolicy =
  os.postXAmzTargetRoute53ResolverPutResolverQueryLogConfigPolicy.handler(async ({ input }) => { throw new Error('Not implemented') })
