import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDomains = os.getDomains.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDomainsDomainId = os.getDomainsDomainId.handler(async ({ input }) => { throw new Error('Not implemented') })
