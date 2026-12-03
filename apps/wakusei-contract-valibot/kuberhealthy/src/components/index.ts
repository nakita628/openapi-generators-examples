import * as v from 'valibot'

export const CheckDetailSchema = v.object({
  ok: v.boolean(),
  errors: v.optional(v.array(v.string())),
  consecutiveFailures: v.optional(v.pipe(v.number(), v.integer())),
  runDuration: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Execution time of the last run in nanoseconds'),
    ),
  ),
  namespace: v.optional(v.string()),
  currentUUID: v.optional(v.string()),
  lastRunUnix: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  successCount: v.optional(v.pipe(v.number(), v.integer())),
  failureCount: v.optional(v.pipe(v.number(), v.integer())),
  lastOKUnix: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  lastFailureUnix: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  additionalMetadata: v.optional(v.string()),
  nextRunUnix: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  podName: v.optional(v.string()),
  timeoutSeconds: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
  runIntervalSeconds: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
})

export type CheckDetailSchema = v.InferOutput<typeof CheckDetailSchema>

export const StateSchema = v.object({
  OK: v.boolean(),
  Errors: v.array(v.string()),
  CheckDetails: v.record(v.string(), CheckDetailSchema),
  CurrentMaster: v.optional(v.string()),
  Metadata: v.optional(v.record(v.string(), v.string())),
})

export type StateSchema = v.InferOutput<typeof StateSchema>

export const ReportSchema = v.object({ errors: v.optional(v.array(v.string())), ok: v.boolean() })

export type ReportSchema = v.InferOutput<typeof ReportSchema>

export const EventSummarySchema = v.object({
  message: v.string(),
  reason: v.string(),
  type: v.string(),
  lastTimestamp: v.optional(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  ),
})

export type EventSummarySchema = v.InferOutput<typeof EventSummarySchema>

export const AdmissionReviewSchema = v.partial(
  v.object({
    apiVersion: v.string(),
    kind: v.string(),
    request: v.object({}),
    response: v.object({}),
  }),
)

export type AdmissionReviewSchema = v.InferOutput<typeof AdmissionReviewSchema>

export const ConversionReviewSchema = v.partial(
  v.object({
    apiVersion: v.string(),
    kind: v.string(),
    request: v.object({}),
    response: v.object({}),
  }),
)

export type ConversionReviewSchema = v.InferOutput<typeof ConversionReviewSchema>
