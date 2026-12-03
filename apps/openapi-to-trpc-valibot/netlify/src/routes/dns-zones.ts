import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.partial(v.object({ account_slug: v.string() })))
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
    .input(v.object({ zone_id: v.string() }))
    .output(DnsZoneSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDnsZonesZoneId: t.procedure.input(v.object({ zone_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putDnsZonesZoneIdTransfer: t.procedure
    .input(
      v.object({
        zone_id: v.string(),
        account_id: v.string(),
        transfer_account_id: v.string(),
        transfer_user_id: v.string(),
      }),
    )
    .output(DnsZoneSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsZonesZoneIdDnsRecords: t.procedure
    .input(v.object({ zone_id: v.string() }))
    .output(DnsRecordsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDnsZonesZoneIdDnsRecords: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsZonesZoneIdDnsRecordsDnsRecordId: t.procedure
    .input(v.object({ zone_id: v.string(), dns_record_id: v.string() }))
    .output(DnsRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDnsZonesZoneIdDnsRecordsDnsRecordId: t.procedure
    .input(v.object({ zone_id: v.string(), dns_record_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
