import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDnsDomainNameRecords = os.getDnsDomainNameRecords.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDnsDomainNameRecords = os.postDnsDomainNameRecords.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDnsDomainNameRecordsRecordId = os.getDnsDomainNameRecordsRecordId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putDnsDomainNameRecordsRecordId = os.putDnsDomainNameRecordsRecordId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteDnsDomainNameRecordsRecordId = os.deleteDnsDomainNameRecordsRecordId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
