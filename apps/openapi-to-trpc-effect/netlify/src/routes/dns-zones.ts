import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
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
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ account_slug: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(DnsZonesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDnsZones: t.procedure
    .input(Schema.toStandardSchemaV1(DnsZoneSetupSchema))
    .output(Schema.toStandardSchemaV1(DnsZoneSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsZonesZoneId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ zone_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DnsZoneSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDnsZonesZoneId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ zone_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDnsZonesZoneIdTransfer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          zone_id: Schema.String,
          account_id: Schema.String,
          transfer_account_id: Schema.String,
          transfer_user_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DnsZoneSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsZonesZoneIdDnsRecords: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ zone_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DnsRecordsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDnsZonesZoneIdDnsRecords: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          zone_id: Schema.String,
          type: Schema.optionalKey(Schema.String),
          hostname: Schema.optionalKey(Schema.String),
          value: Schema.optionalKey(Schema.String),
          ttl: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          priority: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          weight: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          port: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          flag: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          tag: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DnsRecordSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDnsZonesZoneIdDnsRecordsDnsRecordId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ zone_id: Schema.String, dns_record_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DnsRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDnsZonesZoneIdDnsRecordsDnsRecordId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ zone_id: Schema.String, dns_record_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
