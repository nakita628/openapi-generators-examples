import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDomains = os.getDomains.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDomainsRegistrations = os.postDomainsRegistrations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDomainsTransfers = os.postDomainsTransfers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDomainsDomainName = os.getDomainsDomainName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDomainsDomainNameNameservers = os.putDomainsDomainNameNameservers.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putDomainsDomainNameRenew = os.putDomainsDomainNameRenew.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
