import { Schema, SchemaTransformation } from 'effect'

export const CheckDetailSchema = Schema.Struct({
  ok: Schema.Boolean,
  errors: Schema.optionalKey(Schema.Array(Schema.String)),
  consecutiveFailures: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  runDuration: Schema.optionalKey(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Execution time of the last run in nanoseconds' }),
  ),
  namespace: Schema.optionalKey(Schema.String),
  currentUUID: Schema.optionalKey(Schema.String),
  lastRunUnix: Schema.optionalKey(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  successCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  failureCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  lastOKUnix: Schema.optionalKey(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  lastFailureUnix: Schema.optionalKey(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  additionalMetadata: Schema.optionalKey(Schema.String),
  nextRunUnix: Schema.optionalKey(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  podName: Schema.optionalKey(Schema.String),
  timeoutSeconds: Schema.optionalKey(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  runIntervalSeconds: Schema.optionalKey(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type CheckDetailSchema = Schema.Schema.Type<typeof CheckDetailSchema>

export const StateSchema = Schema.Struct({
  OK: Schema.Boolean,
  Errors: Schema.Array(Schema.String),
  CheckDetails: Schema.Record(Schema.String, CheckDetailSchema),
  CurrentMaster: Schema.optionalKey(Schema.String),
  Metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
})

export type StateSchema = Schema.Schema.Type<typeof StateSchema>

export const ReportSchema = Schema.Struct({
  errors: Schema.optionalKey(Schema.Array(Schema.String)),
  ok: Schema.Boolean,
})

export type ReportSchema = Schema.Schema.Type<typeof ReportSchema>

export const EventSummarySchema = Schema.Struct({
  message: Schema.String,
  reason: Schema.String,
  type: Schema.String,
  lastTimestamp: Schema.optionalKey(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type EventSummarySchema = Schema.Schema.Type<typeof EventSummarySchema>

export const AdmissionReviewSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(Schema.String),
  kind: Schema.optionalKey(Schema.String),
  request: Schema.optionalKey(Schema.Struct({})),
  response: Schema.optionalKey(Schema.Struct({})),
})

export type AdmissionReviewSchema = Schema.Schema.Type<typeof AdmissionReviewSchema>

export const ConversionReviewSchema = Schema.Struct({
  apiVersion: Schema.optionalKey(Schema.String),
  kind: Schema.optionalKey(Schema.String),
  request: Schema.optionalKey(Schema.Struct({})),
  response: Schema.optionalKey(Schema.Struct({})),
})

export type ConversionReviewSchema = Schema.Schema.Type<typeof ConversionReviewSchema>
