import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDomains = os.getDomains.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDomains = os.postDomains.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDomainsDomainId = os.getDomainsDomainId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDomainsDomainId = os.deleteDomainsDomainId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchDomainsDomainId = os.patchDomainsDomainId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDomainsDomainIdVerify = os.postDomainsDomainIdVerify.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postDomainsDomainIdForge = os.postDomainsDomainIdForge.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDomainsClaim = os.postDomainsClaim.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDomainsDomainIdClaim = os.getDomainsDomainIdClaim.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDomainsDomainIdClaimVerify = os.postDomainsDomainIdClaimVerify.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
