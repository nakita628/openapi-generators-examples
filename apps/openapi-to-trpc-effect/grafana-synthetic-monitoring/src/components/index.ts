import { Effect, Schema, SchemaGetter, SchemaIssue, SchemaTransformation } from 'effect'

export const LabelSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'The name of the label.',
    jsonSchemaExamples: ['team'],
  }),
  value: Schema.String.annotate({
    description: 'The value of the label.',
    jsonSchemaExamples: ['development'],
  }),
})

export type LabelSchema = Schema.Schema.Type<typeof LabelSchema>

export const CommonSecretPropertiesSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'The name of the secret. Immutable after creation.',
    jsonSchemaExamples: ['my_secret'],
  }),
  description: Schema.String.annotate({
    description: 'The human readable description of the secret.',
    jsonSchemaExamples: ['My secret'],
  }),
  labels: Schema.Array(LabelSchema)
    .check(Schema.isMinLength(0), Schema.isMaxLength(10))
    .annotate({ description: 'Key-value pairs associated with the secret.' }),
})

export type CommonSecretPropertiesSchema = Schema.Schema.Type<typeof CommonSecretPropertiesSchema>

export const SecretMetadataSchema = Schema.Struct({
  uuid: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The unique ID of the secret.',
    jsonSchemaExamples: ['01543325-00b3-4f69-b124-51f54835a245'],
    readOnly: true,
  }),
  org_id: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
    )
    .annotate({ description: 'The ID of the organization the secret belongs to.', readOnly: true }),
  stack_id: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
    )
    .annotate({ description: 'The ID of the stack the secret belongs to.', readOnly: true }),
  created_by: Schema.String.annotate({
    description: 'The ID of the user who created the secret.',
    readOnly: true,
  }),
  created_at: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
      Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
    )
    .annotate({ description: 'The timestamp of secret creation.', readOnly: true }),
  modified_at: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(0n),
      Schema.isLessThanOrEqualToBigInt(9223372036854775808n),
    )
    .annotate({ description: 'The timestamp of the last secret modification.', readOnly: true }),
})

export type SecretMetadataSchema = Schema.Schema.Type<typeof SecretMetadataSchema>

export const SecretSchema = (() => {
  const M0 = CommonSecretPropertiesSchema
  const M1 = Schema.Struct({
    plaintext: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The secret value. Only used for creation and update, never returned.',
        jsonSchemaExamples: ['my secret value'],
        writeOnly: true,
      }),
    ),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type SecretSchema = Schema.Schema.Type<typeof SecretSchema>

export const SecretWithMetadataSchema = (() => {
  const M0 = CommonSecretPropertiesSchema
  const M1 = SecretMetadataSchema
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type SecretWithMetadataSchema = Schema.Schema.Type<typeof SecretWithMetadataSchema>

export const DecryptedSecretSchema = (() => {
  const M0 = SecretWithMetadataSchema
  const M1 = Schema.Struct({
    plaintext: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The secret value.',
        jsonSchemaExamples: ['my secret value'],
        readOnly: true,
      }),
    ),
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
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})()

export type DecryptedSecretSchema = Schema.Schema.Type<typeof DecryptedSecretSchema>

export const ApiResponseSchema = Schema.Struct({
  message: Schema.String.annotate({ jsonSchemaExamples: ['Operation succeeded'] }),
  code: Schema.Literals(['ok', 'invalid_name', 'invalid_label_name', 'invalid_label_value']),
})

export type ApiResponseSchema = Schema.Schema.Type<typeof ApiResponseSchema>
