import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDomainDnsRecords = os.getDomainDnsRecords.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDomainDnsRecords = os.postDomainDnsRecords.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDomainDnsRecordsCount = os.getDomainDnsRecordsCount.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDomainDnsRecordsDomainDnsRecordId = os.getDomainDnsRecordsDomainDnsRecordId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteDomainDnsRecordsDomainDnsRecordId =
  os.deleteDomainDnsRecordsDomainDnsRecordId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchDomainDnsRecordsDomainDnsRecordId =
  os.patchDomainDnsRecordsDomainDnsRecordId.handler(async ({ input }) => { throw new Error('Not implemented') })
