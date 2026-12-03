import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ account_slug: z.string().exactOptional() }))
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
  .input(z.object({ zone_id: z.string() }))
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
  .input(z.object({ zone_id: z.string() }))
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
    z.object({
      zone_id: z.string(),
      account_id: z.string(),
      transfer_account_id: z.string(),
      transfer_user_id: z.string(),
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
  .input(z.object({ zone_id: z.string() }))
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
    z.object({
      zone_id: z.string(),
      type: z.string().exactOptional(),
      hostname: z.string().exactOptional(),
      value: z.string().exactOptional(),
      ttl: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      priority: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      weight: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      port: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      flag: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      tag: z.string().exactOptional(),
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
  .input(z.object({ zone_id: z.string(), dns_record_id: z.string() }))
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
  .input(z.object({ zone_id: z.string(), dns_record_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
