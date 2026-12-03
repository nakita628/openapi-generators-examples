import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'

const t = initTRPC.create()

export const ownershipRouter = t.router({
  getOwnership: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          pageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOwnershipInstall: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String,
          userId: Schema.String,
          modelId: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          customData: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOwnershipUninstallOwnershipId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ownershipId: Schema.String,
          userId: Schema.String,
          cancelOwnership: Schema.optionalKey(Schema.Boolean),
          customData: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOwnershipOwnershipId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ownershipId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOwnershipOwnershipId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ownershipId: Schema.String,
          customData: Schema.optionalKey(Schema.String),
          expires: Schema.optionalKey(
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
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOwnershipOwnershipId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ownershipId: Schema.String,
          customData: Schema.optionalKey(Schema.String),
          expires: Schema.optionalKey(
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
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
