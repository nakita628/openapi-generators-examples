import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DnsRecordSchema,
  DnsRecordsSchema,
  DnsZoneSchema,
  DnsZoneSetupSchema,
  DnsZonesSchema,
} from '../components'

export const getDnsZones = os
  .route({
    method: 'GET',
    path: '/dns_zones',
    tags: ['dnsZone'],
    summary: 'List DNS zones',
    description:
      'Returns the DNS zones for the team given by `account_slug`, or all DNS zones the current user can access.',
    successDescription: 'get all DNS zones the user has access to',
  })
  .input(type({ 'account_slug?': type('string') }))
  .output(DnsZonesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDnsZones = os
  .route({
    method: 'POST',
    path: '/dns_zones',
    tags: ['dnsZone'],
    summary: 'Create a DNS zone',
    successStatus: 201,
  })
  .input(DnsZoneSetupSchema)
  .output(DnsZoneSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDnsZonesZoneId = os
  .route({
    method: 'GET',
    path: '/dns_zones/{zone_id}',
    tags: ['dnsZone'],
    summary: 'Get a DNS zone',
    successDescription: 'get a single DNS zone',
  })
  .input(type({ zone_id: type('string') }))
  .output(DnsZoneSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDnsZonesZoneId = os
  .route({
    method: 'DELETE',
    path: '/dns_zones/{zone_id}',
    tags: ['dnsZone'],
    summary: 'Delete a DNS zone',
    successStatus: 204,
    successDescription: 'delete a single DNS zone',
  })
  .input(type({ zone_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDnsZonesZoneIdTransfer = os
  .route({
    method: 'PUT',
    path: '/dns_zones/{zone_id}/transfer',
    tags: ['dnsZone'],
    summary: 'Transfer a DNS zone to another team',
    successDescription: 'transfer a DNS zone to another account',
  })
  .input(
    type({
      zone_id: type('string'),
      account_id: type('string'),
      transfer_account_id: type('string'),
      transfer_user_id: type('string'),
    }),
  )
  .output(DnsZoneSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDnsZonesZoneIdDnsRecords = os
  .route({
    method: 'GET',
    path: '/dns_zones/{zone_id}/dns_records',
    tags: ['dnsZone'],
    summary: "List a DNS zone's records",
    successDescription: 'get all DNS records for a single DNS zone',
  })
  .input(type({ zone_id: type('string') }))
  .output(DnsRecordsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDnsZonesZoneIdDnsRecords = os
  .route({
    method: 'POST',
    path: '/dns_zones/{zone_id}/dns_records',
    tags: ['dnsZone'],
    summary: 'Create a DNS record',
    successStatus: 201,
  })
  .input(
    type({
      zone_id: type('string'),
      'type?': type('string'),
      'hostname?': type('string'),
      'value?': type('string'),
      'ttl?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'priority?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'weight?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'port?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'flag?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'tag?': type('string'),
    }),
  )
  .output(DnsRecordSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDnsZonesZoneIdDnsRecordsDnsRecordId = os
  .route({
    method: 'GET',
    path: '/dns_zones/{zone_id}/dns_records/{dns_record_id}',
    tags: ['dnsZone'],
    summary: 'Get a DNS record',
    successDescription: 'get a single DNS record',
  })
  .input(type({ zone_id: type('string'), dns_record_id: type('string') }))
  .output(DnsRecordSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDnsZonesZoneIdDnsRecordsDnsRecordId = os
  .route({
    method: 'DELETE',
    path: '/dns_zones/{zone_id}/dns_records/{dns_record_id}',
    tags: ['dnsZone'],
    summary: 'Delete a DNS record',
    successStatus: 204,
    successDescription: 'record deleted',
  })
  .input(type({ zone_id: type('string'), dns_record_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
