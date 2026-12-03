import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDomains = os.getDomains.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDomains = os.postDomains.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDomainsCount = os.getDomainsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDomainsId = os.getDomainsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDomainsId = os.postDomainsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDomainsId = os.deleteDomainsId.handler(async ({ input }) => { throw new Error('Not implemented') })
