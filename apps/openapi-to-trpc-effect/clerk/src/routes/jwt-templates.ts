import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { DeletedObjectSchema, JWTTemplateSchema } from '../components'

const t = initTRPC.create()

export const jwtTemplatesRouter = t.router({
  getJwtTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paginated: Schema.optionalKey(Schema.Boolean),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(JWTTemplateSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJwtTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'JWT template name' }),
          claims: Schema.Struct({}).annotate({ description: 'JWT template claims in JSON format' }),
          lifetime: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(30),
                Schema.isLessThanOrEqualTo(315360000),
              ),
            ).annotate({ description: 'JWT lifetime' }),
          ),
          allowed_clock_skew: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(300),
              ),
            ).annotate({ description: 'JWT allowed clock skew' }),
          ),
          custom_signing_key: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether a custom signing key/algorithm is also provided for this template',
            }),
          ),
          signing_algorithm: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The custom signing algorithm to use when minting JWTs. Required if `custom_signing_key` is `true`.',
            }),
          ),
          signing_key: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The custom signing private key to use when minting JWTs. Required if `custom_signing_key` is `true`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JWTTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJwtTemplatesTemplateId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(JWTTemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteJwtTemplatesTemplateId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ template_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeletedObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchJwtTemplatesTemplateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          template_id: Schema.String,
          name: Schema.String.annotate({ description: 'JWT template name' }),
          claims: Schema.Struct({}).annotate({ description: 'JWT template claims in JSON format' }),
          lifetime: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(30),
                Schema.isLessThanOrEqualTo(315360000),
              ),
            ).annotate({ description: 'JWT lifetime' }),
          ),
          allowed_clock_skew: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(300),
              ),
            ).annotate({ description: 'JWT allowed clock skew' }),
          ),
          custom_signing_key: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether a custom signing key/algorithm is also provided for this template',
            }),
          ),
          signing_algorithm: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The custom signing algorithm to use when minting JWTs. Required if `custom_signing_key` is `true`.',
            }),
          ),
          signing_key: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The custom signing private key to use when minting JWTs. Required if `custom_signing_key` is `true`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JWTTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
