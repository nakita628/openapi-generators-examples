import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DnsRecordSchema,
  DnsRecordsSchema,
  DnsZoneSchema,
  DnsZoneSetupSchema,
  DnsZonesSchema,
} from '../components'

const t = initTRPC.create()

export const dnsZonesRouter = t.router({
  getDnsZones: t.procedure
    .input(z.object({ account_slug: z.string().exactOptional() }))
    .output(DnsZonesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDnsZones: t.procedure
    .input(DnsZoneSetupSchema)
    .output(DnsZoneSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsZonesZoneId: t.procedure
    .input(z.object({ zone_id: z.string() }))
    .output(DnsZoneSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDnsZonesZoneId: t.procedure.input(z.object({ zone_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putDnsZonesZoneIdTransfer: t.procedure
    .input(
      z.object({
        zone_id: z.string(),
        account_id: z.string(),
        transfer_account_id: z.string(),
        transfer_user_id: z.string(),
      }),
    )
    .output(DnsZoneSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsZonesZoneIdDnsRecords: t.procedure
    .input(z.object({ zone_id: z.string() }))
    .output(DnsRecordsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDnsZonesZoneIdDnsRecords: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsZonesZoneIdDnsRecordsDnsRecordId: t.procedure
    .input(z.object({ zone_id: z.string(), dns_record_id: z.string() }))
    .output(DnsRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDnsZonesZoneIdDnsRecordsDnsRecordId: t.procedure
    .input(z.object({ zone_id: z.string(), dns_record_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
