import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetRoute53ResolverCreateResolverQueryLogConfig =
  os.postXAmzTargetRoute53ResolverCreateResolverQueryLogConfig.handler(async ({ input }) => { throw new Error('Not implemented') })
