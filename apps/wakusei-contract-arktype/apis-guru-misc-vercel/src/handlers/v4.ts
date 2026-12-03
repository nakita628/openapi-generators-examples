import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV4Aliases = os.getV4Aliases.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4AliasesIdOrAlias = os.getV4AliasesIdOrAlias.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV4Domains = os.postV4Domains.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV4DomainsBuy = os.postV4DomainsBuy.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4DomainsPrice = os.getV4DomainsPrice.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4DomainsStatus = os.getV4DomainsStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV4DomainsDomainRecords = os.getV4DomainsDomainRecords.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
