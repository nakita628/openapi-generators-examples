import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV4Domains = os.getV4Domains.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4DomainsName = os.getV4DomainsName.handler(async ({ input }) => { throw new Error('Not implemented') })
