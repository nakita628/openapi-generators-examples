import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  ApiStageSchema,
  DoubleSchema,
  IntegerSchema,
  PatchOperationSchema,
  QuotaPeriodTypeSchema,
  StringSchema,
  UsagePlanKeySchema,
  UsagePlanKeysSchema,
  UsagePlanSchema,
  UsagePlansSchema,
  UsageSchema,
} from '../components'

const t = initTRPC.create()

export const usageplansRouter = t.router({
  getUsageplans: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          position: Schema.optionalKey(Schema.String),
          keyId: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsagePlansSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsageplans: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'The name of the usage plan.' }),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'The description of the usage plan.' }),
          ),
          apiStages: Schema.optionalKey(
            Schema.Array(ApiStageSchema).annotate({
              description: 'The associated API stages of the usage plan.',
            }),
          ),
          throttle: Schema.optionalKey(
            Schema.Struct({
              burstLimit: Schema.optionalKey(
                (() => {
                  const M0 = IntegerSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The API target request burst rate limit. This allows more requests through for a period of time than the target rate limit.',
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
              rateLimit: Schema.optionalKey(
                (() => {
                  const M0 = DoubleSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The API target request rate limit.',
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
            }).annotate({ description: ' The API request rate limits.' }),
          ),
          quota: Schema.optionalKey(
            Schema.Struct({
              limit: Schema.optionalKey(
                (() => {
                  const M0 = IntegerSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The target maximum number of requests that can be made in a given time period.',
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
              offset: Schema.optionalKey(
                (() => {
                  const M0 = IntegerSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The number of requests subtracted from the given limit in the initial time period.',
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
              period: Schema.optionalKey(
                (() => {
                  const M0 = QuotaPeriodTypeSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The time period in which the limit applies. Valid values are "DAY", "WEEK" or "MONTH".',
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
            }).annotate({ description: 'Quotas configured for a usage plan.' }),
          ),
          tags: Schema.optionalKey(
            Schema.Record(Schema.String, StringSchema).annotate({
              description:
                'The key-value map of strings. The valid character set is [a-zA-Z+-=._:/]. The tag key can be up to 128 characters and must not start with <code>aws:</code>. The tag value can be up to 256 characters.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsagePlanSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsageplansUsageplanIdKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usageplanId: Schema.String,
          position: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsagePlanKeysSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsageplansUsageplanIdKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usageplanId: Schema.String,
          keyId: Schema.String.annotate({
            description: 'The identifier of a UsagePlanKey resource for a plan customer.',
          }),
          keyType: Schema.String.annotate({
            description: 'The type of a UsagePlanKey resource for a plan customer.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsagePlanKeySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsageplansUsageplanId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ usageplanId: Schema.String })))
    .output(Schema.toStandardSchemaV1(UsagePlanSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsageplansUsageplanId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ usageplanId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsageplansUsageplanId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usageplanId: Schema.String,
          patchOperations: Schema.optionalKey(
            Schema.Array(PatchOperationSchema).annotate({
              description:
                'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsagePlanSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsageplansUsageplanIdKeysKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ usageplanId: Schema.String, keyId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsagePlanKeySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsageplansUsageplanIdKeysKeyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ usageplanId: Schema.String, keyId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsageplansUsageplanIdUsageStartDateEndDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usageplanId: Schema.String,
          keyId: Schema.optionalKey(Schema.String),
          startDate: Schema.String,
          endDate: Schema.String,
          position: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsageplansUsageplanIdKeysKeyIdUsage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          usageplanId: Schema.String,
          keyId: Schema.String,
          patchOperations: Schema.optionalKey(
            Schema.Array(PatchOperationSchema).annotate({
              description:
                'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
