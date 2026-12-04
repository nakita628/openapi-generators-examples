import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ApiResponseSchema,
  IPListEntrySchema,
  IPListModeSchema,
  IPListTypeSchema,
} from '../components'

const t = initTRPC.create()

export const iplistsRouter = t.router({
  getIplistsType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: IPListTypeSchema,
          filter: Schema.optionalKey(Schema.String),
          from: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          order: Schema.optionalKey(
            Schema.Literals(['ASC', 'DESC']).annotate({ jsonSchemaExamples: ['ASC'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(IPListEntrySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIplistsType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: IPListTypeSchema,
          ipornet: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'IP address or network in CIDR format, for example `192.168.1.2/32`, `192.168.0.0/24`, `2001:db8::/32`',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'optional description' }),
          ),
          mode: Schema.optionalKey(IPListModeSchema),
          protocols: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Defines the protocol the entry applies to. `0` means all the supported protocols, 1 SSH, 2 FTP, 4 WebDAV, 8 HTTP. Protocols can be combined, for example 3 means SSH and FTP',
            }),
          ),
          created_at: Schema.optionalKey(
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
              )
              .annotate({ description: 'creation time as unix timestamp in milliseconds' }),
          ),
          updated_at: Schema.optionalKey(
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
              )
              .annotate({ description: 'last update time as unix timestamp in millisecond' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIplistsTypeIpornet: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ type: IPListTypeSchema, ipornet: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(IPListEntrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIplistsTypeIpornet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: IPListTypeSchema,
          ipornet: Schema.String,
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'optional description' }),
          ),
          mode: Schema.optionalKey(IPListModeSchema),
          protocols: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Defines the protocol the entry applies to. `0` means all the supported protocols, 1 SSH, 2 FTP, 4 WebDAV, 8 HTTP. Protocols can be combined, for example 3 means SSH and FTP',
            }),
          ),
          created_at: Schema.optionalKey(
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
              )
              .annotate({ description: 'creation time as unix timestamp in milliseconds' }),
          ),
          updated_at: Schema.optionalKey(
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
              )
              .annotate({ description: 'last update time as unix timestamp in millisecond' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIplistsTypeIpornet: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ type: IPListTypeSchema, ipornet: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(ApiResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
