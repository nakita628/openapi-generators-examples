import { Effect, Schema } from 'effect'

export const GetStatusSchema = Schema.Struct({
  answered_by: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Not Available'))),
  error: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Call cant be placed'))),
  option_selected: Schema.optionalKey(Schema.String),
  phone_number: Schema.optionalKey(Schema.String),
  previously_verified_at: Schema.optionalKey(Schema.String),
  progress: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Not Available'))),
  token: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Not Available'))),
})

export type GetStatusSchema = Schema.Schema.Type<typeof GetStatusSchema>

export const ValidationErrorSchema = Schema.Struct({
  loc: Schema.Array(Schema.String),
  msg: Schema.String,
  type: Schema.String,
})

export type ValidationErrorSchema = Schema.Schema.Type<typeof ValidationErrorSchema>

export const HTTPValidationErrorSchema = Schema.Struct({
  detail: Schema.optionalKey(Schema.Array(ValidationErrorSchema)),
})

export type HTTPValidationErrorSchema = Schema.Schema.Type<typeof HTTPValidationErrorSchema>

export const PlaceCallSchema = Schema.Struct({
  answered_by: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Not Available'))),
  error: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Call cant be placed'))),
  option_selected: Schema.optionalKey(Schema.String),
  phone_number: Schema.optionalKey(Schema.String),
  previously_verified_at: Schema.optionalKey(Schema.String),
  progress: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Not Available'))),
  token: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Not Available'))),
})

export type PlaceCallSchema = Schema.Schema.Type<typeof PlaceCallSchema>

export const VerifyNameMetaSchema = Schema.Struct({
  job_id: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('111111111111111111111111')),
  ),
  job_time: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(24)),
  ),
  query: Schema.String,
})

export type VerifyNameMetaSchema = Schema.Schema.Type<typeof VerifyNameMetaSchema>

export const StatusCallSchema = Schema.Struct({ data: GetStatusSchema, meta: VerifyNameMetaSchema })

export type StatusCallSchema = Schema.Schema.Type<typeof StatusCallSchema>

export const VerifyNameDataSchema = Schema.Struct({
  business_name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Not Available'))),
  city: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Not Available'))),
  department_code_and_type: Schema.Array(Schema.String).pipe(
    Schema.withDecodingDefault(Effect.succeed([])),
  ),
  entity_type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Not Available'))),
  is_gstn_verified: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  nature_of_business: Schema.Array(Schema.String).pipe(
    Schema.withDecodingDefault(Effect.succeed([])),
  ),
  pincode: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(999999)),
  ),
  registration_date: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('Not Available')),
  ),
  registration_type: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('Not Available')),
  ),
  state: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Not Available'))),
})

export type VerifyNameDataSchema = Schema.Schema.Type<typeof VerifyNameDataSchema>

export const VerifyNameSchema = Schema.Struct({
  data: Schema.Array(VerifyNameDataSchema),
  meta: VerifyNameMetaSchema,
})

export type VerifyNameSchema = Schema.Schema.Type<typeof VerifyNameSchema>

export const VerifyPhoneSchema = Schema.Struct({
  data: PlaceCallSchema,
  meta: VerifyNameMetaSchema,
})

export type VerifyPhoneSchema = Schema.Schema.Type<typeof VerifyPhoneSchema>
