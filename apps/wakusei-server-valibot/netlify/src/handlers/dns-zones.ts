import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ account_slug: v.optional(v.string()) }))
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
  .input(v.object({ zone_id: v.string() }))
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
  .input(v.object({ zone_id: v.string() }))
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
    v.object({
      zone_id: v.string(),
      account_id: v.string(),
      transfer_account_id: v.string(),
      transfer_user_id: v.string(),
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
  .input(v.object({ zone_id: v.string() }))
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
    v.object({
      zone_id: v.string(),
      type: v.optional(v.string()),
      hostname: v.optional(v.string()),
      value: v.optional(v.string()),
      ttl: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      priority: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      weight: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      port: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      flag: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      tag: v.optional(v.string()),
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
  .input(v.object({ zone_id: v.string(), dns_record_id: v.string() }))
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
  .input(v.object({ zone_id: v.string(), dns_record_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
