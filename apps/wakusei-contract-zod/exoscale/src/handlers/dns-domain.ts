import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDnsDomainDomainIdRecord = os.getDnsDomainDomainIdRecord.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postDnsDomainDomainIdRecord = os.postDnsDomainDomainIdRecord.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDnsDomain = os.getDnsDomain.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDnsDomain = os.postDnsDomain.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDnsDomainDomainIdRecordRecordId = os.getDnsDomainDomainIdRecordRecordId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putDnsDomainDomainIdRecordRecordId = os.putDnsDomainDomainIdRecordRecordId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteDnsDomainDomainIdRecordRecordId =
  os.deleteDnsDomainDomainIdRecordRecordId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDnsDomainIdZone = os.getDnsDomainIdZone.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDnsDomainId = os.getDnsDomainId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDnsDomainId = os.deleteDnsDomainId.handler(async ({ input }) => { throw new Error('Not implemented') })
