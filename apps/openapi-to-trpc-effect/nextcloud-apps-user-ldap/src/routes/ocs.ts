import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { OCSMetaSchema } from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  postOcsV2PhpAppsUserLdapApiV1Config: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({
            meta: OCSMetaSchema,
            data: Schema.Struct({ configID: Schema.String }),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsUserLdapApiV1ConfigConfigID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          configID: Schema.String.check(Schema.isPattern(/^.*$/)).pipe(
            Schema.withDecodingDefault(Effect.succeed('')),
          ),
          showPassword: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({
            meta: OCSMetaSchema,
            data: Schema.Record(Schema.String, Schema.Struct({})),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsUserLdapApiV1ConfigConfigID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          configID: Schema.String.check(Schema.isPattern(/^.*$/)).pipe(
            Schema.withDecodingDefault(Effect.succeed('')),
          ),
          configData: Schema.Record(Schema.String, Schema.Struct({})).annotate({
            description: 'New config',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({
            meta: OCSMetaSchema,
            data: Schema.Record(Schema.String, Schema.Struct({})),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsUserLdapApiV1ConfigConfigID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          configID: Schema.String.check(Schema.isPattern(/^.*$/)).pipe(
            Schema.withDecodingDefault(Effect.succeed('')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsUserLdapApiV1ConfigConfigIDTest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          configID: Schema.String.check(Schema.isPattern(/^.*$/)).pipe(
            Schema.withDecodingDefault(Effect.succeed('')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({
            meta: OCSMetaSchema,
            data: Schema.Struct({ success: Schema.Boolean, message: Schema.String }),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsUserLdapApiV1ConfigConfigIDCopy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          configID: Schema.String.check(Schema.isPattern(/^.*$/)).pipe(
            Schema.withDecodingDefault(Effect.succeed('')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({
            meta: OCSMetaSchema,
            data: Schema.Struct({ configID: Schema.String }),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsUserLdapApiV1WizardConfigIDWizardAction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          configID: Schema.String,
          wizardAction: Schema.String,
          loginName: Schema.NullOr(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
            .annotate({ description: 'Login name to test for testLoginName action' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({
            meta: OCSMetaSchema,
            data: Schema.Struct({
              changes: Schema.Record(
                Schema.String,
                Schema.Union([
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
                  ),
                  Schema.Array(Schema.String),
                ]),
              ),
              options: Schema.optionalKey(
                Schema.Record(Schema.String, Schema.Array(Schema.String)),
              ),
            }),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsUserLdapApiV1WizardClearMappings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subject: Schema.Literals(['user', 'group']).annotate({
            description: 'Whether to clear group or user mappings',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
