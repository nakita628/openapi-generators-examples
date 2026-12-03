import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetLightsail20161128CreateDomainEntry =
  os.postXAmzTargetLightsail20161128CreateDomainEntry.handler(async ({ input }) => { throw new Error('Not implemented') })
