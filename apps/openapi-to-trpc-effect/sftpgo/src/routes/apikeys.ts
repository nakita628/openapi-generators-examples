import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { APIKeySchema, APIKeyScopeSchema, ApiResponseSchema } from '../components'

const t = initTRPC.create()

export const apikeysRouter = t.router({
  getApikeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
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
    .output(Schema.toStandardSchemaV1(Schema.Array(APIKeySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApikeys: t.procedure
    .input(Schema.toStandardSchemaV1(APIKeySchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mesage: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'API key created. This is the only time the API key is visible, please save it.',
              ],
            }),
          ),
          key: Schema.optionalKey(Schema.String.annotate({ description: 'generated API key' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApikeysId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(APIKeySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApikeysId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'User friendly key name' }),
          ),
          key: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'We store the hash of the key. This is just like a password. For security reasons this field is omitted when you search/get API keys',
            }),
          ),
          scope: Schema.optionalKey(APIKeyScopeSchema),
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
              .annotate({ description: 'last update time as unix timestamp in milliseconds' }),
          ),
          last_use_at: Schema.optionalKey(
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
              .annotate({
                description:
                  'last use time as unix timestamp in milliseconds. It is saved at most once every 10 minutes',
              }),
          ),
          expires_at: Schema.optionalKey(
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
              .annotate({ description: 'expiration time as unix timestamp in milliseconds' }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'optional description' }),
          ),
          user: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'username associated with this API key. If empty and the scope is "user scope" the key can impersonate any user',
            }),
          ),
          admin: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'admin associated with this API key. If empty and the scope is "admin scope" the key can impersonate any admin',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApikeysId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ApiResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
