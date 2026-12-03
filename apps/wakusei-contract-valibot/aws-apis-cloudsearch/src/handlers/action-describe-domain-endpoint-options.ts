import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeDomainEndpointOptions =
  os.getActionDescribeDomainEndpointOptions.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeDomainEndpointOptions =
  os.postActionDescribeDomainEndpointOptions.handler(async ({ input }) => { throw new Error('Not implemented') })
