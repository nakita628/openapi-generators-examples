import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDomains = os.getDomains.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDomains = os.postDomains.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDomainsVerifyDomain = os.getDomainsVerifyDomain.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDomainsVerifyDomain = os.postDomainsVerifyDomain.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDomainsDomain = os.deleteDomainsDomain.handler(async ({ input }) => { throw new Error('Not implemented') })
