import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import {
  ProviderDetailResponseSchema,
  ProviderResponseSchema,
  ProvidersCountResponseSchema,
} from '../components'

const t = initTRPC.create()

export const providersRouter = t.router({
  getProviders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          capability: Schema.optionalKey(Schema.String),
          dataset$filter: Schema.optionalKey(Schema.String),
          fullAccountNumberFields: Schema.optionalKey(Schema.String),
          institutionId: Schema.optionalKey(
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
          name: Schema.optionalKey(Schema.String),
          priority: Schema.optionalKey(Schema.String),
          providerId: Schema.optionalKey(Schema.String),
          skip: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          top: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProviderResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          capability: Schema.optionalKey(Schema.String),
          dataset$filter: Schema.optionalKey(Schema.String),
          fullAccountNumberFields: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          priority: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProvidersCountResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersProviderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          providerId: Schema.Union([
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
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProviderDetailResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
