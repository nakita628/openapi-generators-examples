import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  EventProtocolsSchema,
  FsEventActionSchema,
  FsEventSchema,
  FsEventStatusSchema,
  FsProvidersSchema,
  LogEventSchema,
  LogEventTypeSchema,
  ProviderEventActionSchema,
  ProviderEventObjectTypeSchema,
  ProviderEventSchema,
} from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEventsFs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_timestamp: Schema.Union([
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
              Schema.isGreaterThanOrEqualToBigInt(0n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          end_timestamp: Schema.Union([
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
              Schema.isGreaterThanOrEqualToBigInt(0n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          actions: Schema.optionalKey(Schema.Array(FsEventActionSchema)),
          username: Schema.optionalKey(Schema.String),
          ip: Schema.optionalKey(Schema.String),
          ssh_cmd: Schema.optionalKey(Schema.String),
          fs_provider: Schema.optionalKey(FsProvidersSchema),
          bucket: Schema.optionalKey(Schema.String),
          endpoint: Schema.optionalKey(Schema.String),
          protocols: Schema.optionalKey(Schema.Array(EventProtocolsSchema)),
          statuses: Schema.optionalKey(Schema.Array(FsEventStatusSchema)),
          instance_ids: Schema.optionalKey(Schema.Array(Schema.String)),
          from_id: Schema.optionalKey(Schema.String),
          role: Schema.optionalKey(Schema.String),
          csv_export: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          order: Schema.optionalKey(
            Schema.Literals(['ASC', 'DESC']).annotate({ jsonSchemaExamples: ['DESC'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(FsEventSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsProvider: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_timestamp: Schema.Union([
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
              Schema.isGreaterThanOrEqualToBigInt(0n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          end_timestamp: Schema.Union([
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
              Schema.isGreaterThanOrEqualToBigInt(0n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          actions: Schema.optionalKey(Schema.Array(ProviderEventActionSchema)),
          username: Schema.optionalKey(Schema.String),
          ip: Schema.optionalKey(Schema.String),
          object_name: Schema.optionalKey(Schema.String),
          object_types: Schema.optionalKey(Schema.Array(ProviderEventObjectTypeSchema)),
          instance_ids: Schema.optionalKey(Schema.Array(Schema.String)),
          from_id: Schema.optionalKey(Schema.String),
          role: Schema.optionalKey(Schema.String),
          csv_export: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          omit_object_data: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          order: Schema.optionalKey(
            Schema.Literals(['ASC', 'DESC']).annotate({ jsonSchemaExamples: ['DESC'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ProviderEventSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_timestamp: Schema.Union([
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
              Schema.isGreaterThanOrEqualToBigInt(0n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          end_timestamp: Schema.Union([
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
              Schema.isGreaterThanOrEqualToBigInt(0n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          events: Schema.optionalKey(Schema.Array(LogEventTypeSchema)),
          username: Schema.optionalKey(Schema.String),
          ip: Schema.optionalKey(Schema.String),
          protocols: Schema.optionalKey(Schema.Array(EventProtocolsSchema)),
          instance_ids: Schema.optionalKey(Schema.Array(Schema.String)),
          from_id: Schema.optionalKey(Schema.String),
          role: Schema.optionalKey(Schema.String),
          csv_export: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          order: Schema.optionalKey(
            Schema.Literals(['ASC', 'DESC']).annotate({ jsonSchemaExamples: ['DESC'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(LogEventSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
