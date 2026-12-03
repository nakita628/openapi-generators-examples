import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDnsZones = os.getDnsZones.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDnsZones = os.postDnsZones.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDnsZonesZoneId = os.getDnsZonesZoneId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDnsZonesZoneId = os.deleteDnsZonesZoneId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putDnsZonesZoneIdTransfer = os.putDnsZonesZoneIdTransfer.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDnsZonesZoneIdDnsRecords = os.getDnsZonesZoneIdDnsRecords.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postDnsZonesZoneIdDnsRecords = os.postDnsZonesZoneIdDnsRecords.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDnsZonesZoneIdDnsRecordsDnsRecordId =
  os.getDnsZonesZoneIdDnsRecordsDnsRecordId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDnsZonesZoneIdDnsRecordsDnsRecordId =
  os.deleteDnsZonesZoneIdDnsRecordsDnsRecordId.handler(async ({ input }) => { throw new Error('Not implemented') })
