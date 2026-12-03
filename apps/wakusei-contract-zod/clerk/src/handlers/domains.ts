import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDomains = os.getDomains.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDomains = os.postDomains.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDomainsDomainId = os.deleteDomainsDomainId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchDomainsDomainId = os.patchDomainsDomainId.handler(async ({ input }) => { throw new Error('Not implemented') })
