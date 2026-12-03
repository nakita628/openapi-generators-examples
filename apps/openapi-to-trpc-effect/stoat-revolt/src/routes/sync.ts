import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import { ChannelUnreadSchema, OptionsFetchSettingsSchema } from '../components'

const t = initTRPC.create()

export const syncRouter = t.router({
  postSyncSettingsFetch: t.procedure
    .input(Schema.toStandardSchemaV1(OptionsFetchSettingsSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Record(
          Schema.String,
          Schema.Array(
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
          ).check(Schema.isBetweenLength(2, 2)),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSyncSettingsSet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.optionalKey(
            Schema.NullOr(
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
            ).annotate({
              description: 'Timestamp of settings change.\n\nUsed to avoid feedback loops.',
            }),
          ),
          body: Schema.Record(Schema.String, Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSyncUnreads: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ChannelUnreadSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
