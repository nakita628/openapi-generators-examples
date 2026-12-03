import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDomainsDomainCheck = os.getDomainsDomainCheck.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDomainsDomainRank = os.getDomainsDomainRank.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDomainsDomainWhois = os.getDomainsDomainWhois.handler(async ({ input }) => { throw new Error('Not implemented') })
