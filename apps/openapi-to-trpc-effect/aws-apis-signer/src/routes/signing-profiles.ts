import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  AddProfilePermissionResponseSchema,
  CertificateArnSchema,
  GetSigningProfileResponseSchema,
  ImageFormatSchema,
  IntegerSchema,
  ListProfilePermissionsResponseSchema,
  ListSigningProfilesResponseSchema,
  PutSigningProfileResponseSchema,
  RemoveProfilePermissionResponseSchema,
  SigningConfigurationOverridesSchema,
  SigningParameterValueSchema,
  SigningProfileStatusSchema,
  TagValueSchema,
  ValidityTypeSchema,
} from '../components'

const t = initTRPC.create()

export const signingProfilesRouter = t.router({
  getSigningProfilesProfileNamePermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileName: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9_]{2,}/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          nextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListProfilePermissionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSigningProfilesProfileNamePermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileName: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9_]{2,}/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          profileVersion: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9]{10}$/),
              Schema.makeFilter((input) => [...input].length === 10, {
                expected: 'a string of 10 characters',
              }),
            ).annotate({ description: 'The version of the signing profile.' }),
          ),
          action: Schema.String.annotate({
            description: 'The AWS Signer action permitted as part of cross-account permissions.',
          }),
          principal: Schema.String.annotate({
            description:
              'The AWS principal receiving cross-account permissions. This may be an IAM role or another AWS account ID.',
          }),
          revisionId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A unique identifier for the current profile revision.',
            }),
          ),
          statementId: Schema.String.annotate({
            description: 'A unique identifier for the cross-account permission statement.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AddProfilePermissionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSigningProfilesProfileName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileName: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9_]{2,}/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          profileOwner: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[0-9]{12}$/),
              Schema.makeFilter((input) => [...input].length === 12, {
                expected: 'a string of 12 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetSigningProfileResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSigningProfilesProfileName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileName: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9_]{2,}/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          signingMaterial: Schema.optionalKey(
            Schema.Struct({
              certificateArn: Schema.optionalKey(
                (() => {
                  const M0 = CertificateArnSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The Amazon Resource Name (ARN) of the certificates that is used to sign your code.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({ description: 'The ACM certificate that is used to sign your code.' }),
          ),
          signatureValidityPeriod: Schema.optionalKey(
            Schema.Struct({
              value: Schema.optionalKey(
                (() => {
                  const M0 = IntegerSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The numerical value of the time unit for signature validity.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              type: Schema.optionalKey(
                (() => {
                  const M0 = ValidityTypeSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The time unit for signature validity.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({ description: 'The validity period for a signing job.' }),
          ),
          platformId: Schema.String.annotate({
            description: 'The ID of the signing platform to be created.',
          }),
          overrides: Schema.optionalKey(
            Schema.Struct({
              signingConfiguration: Schema.optionalKey(
                (() => {
                  const M0 = SigningConfigurationOverridesSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'A signing configuration that overrides the default encryption or hash algorithm of a signing job.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              signingImageFormat: Schema.optionalKey(
                (() => {
                  const M0 = ImageFormatSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'A signed image is a JSON object. When overriding the default signing platform configuration, a customer can select either of two signing formats, <code>JSONEmbedded</code> or <code>JSONDetached</code>. (A third format value, <code>JSON</code>, is reserved for future use.) With <code>JSONEmbedded</code>, the signing image has the payload embedded in it. With <code>JSONDetached</code>, the payload is not be embedded in the signing image.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
            }).annotate({
              description:
                'Any overrides that are applied to the signing configuration of a code signing platform.',
            }),
          ),
          signingParameters: Schema.optionalKey(
            Schema.Record(Schema.String, SigningParameterValueSchema).annotate({
              description:
                'Map of key-value pairs for signing. These can include any information that you want to use during signing.',
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Record(Schema.String, TagValueSchema).annotate({
              description: 'Tags to be associated with the signing profile that is being created.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PutSigningProfileResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSigningProfilesProfileName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileName: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9_]{2,}/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSigningProfiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includeCanceled: Schema.optionalKey(Schema.Boolean),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(25),
            ),
          ),
          nextToken: Schema.optionalKey(Schema.String),
          platformId: Schema.optionalKey(Schema.String),
          statuses: Schema.optionalKey(Schema.Array(SigningProfileStatusSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListSigningProfilesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSigningProfilesProfileNamePermissionsStatementIdRevisionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileName: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9_]{2,}/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          revisionId: Schema.String,
          statementId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RemoveProfilePermissionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSigningProfilesProfileNameRevoke: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileName: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9_]{2,}/),
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 64, {
              expected: 'a string of at most 64 characters',
            }),
          ),
          profileVersion: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9]{10}$/),
            Schema.makeFilter((input) => [...input].length === 10, {
              expected: 'a string of 10 characters',
            }),
          ).annotate({ description: 'The version of the signing profile to be revoked.' }),
          reason: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 500, {
              expected: 'a string of at most 500 characters',
            }),
          ).annotate({ description: 'The reason for revoking a signing profile.' }),
          effectiveTime: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'A timestamp for when revocation of a Signing Profile should become effective. Signatures generated using the signing profile after this timestamp are not trusted.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
