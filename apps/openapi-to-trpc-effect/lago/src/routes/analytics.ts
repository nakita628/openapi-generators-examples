import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  CountrySchema,
  CurrencySchema,
  GrossRevenuesSchema,
  InvoiceCollectionsSchema,
  InvoicedUsagesSchema,
  MrrsSchema,
  OverdueBalancesSchema,
  UsagesSchema,
} from '../components'

const t = initTRPC.create()

export const analyticsRouter = t.router({
  getAnalyticsGrossRevenue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          currency: Schema.optionalKey(
            (() => {
              const M0 = CurrencySchema
              const M1 = Schema.Unknown.annotate({ jsonSchemaExamples: ['USD'] })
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
                            typeof value === 'object' && value !== null && !Array.isArray(value),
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
          external_customer_id: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
            }),
          ),
          billing_entity_code: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['acme_corp'] }),
          ),
          months: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [12] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GrossRevenuesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsInvoiceCollection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          currency: Schema.optionalKey(
            (() => {
              const M0 = CurrencySchema
              const M1 = Schema.Unknown.annotate({ jsonSchemaExamples: ['USD'] })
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
                            typeof value === 'object' && value !== null && !Array.isArray(value),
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
          billing_entity_code: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['acme_corp'] }),
          ),
          months: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [12] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvoiceCollectionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsInvoicedUsage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          currency: Schema.optionalKey(
            (() => {
              const M0 = CurrencySchema
              const M1 = Schema.Unknown.annotate({ jsonSchemaExamples: ['USD'] })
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
                            typeof value === 'object' && value !== null && !Array.isArray(value),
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
          billing_entity_code: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['acme_corp'] }),
          ),
          months: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [12] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvoicedUsagesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsMrr: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          currency: Schema.optionalKey(
            (() => {
              const M0 = CurrencySchema
              const M1 = Schema.Unknown.annotate({ jsonSchemaExamples: ['USD'] })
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
                            typeof value === 'object' && value !== null && !Array.isArray(value),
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
          billing_entity_code: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['acme_corp'] }),
          ),
          months: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [12] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MrrsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsOverdueBalance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          currency: Schema.optionalKey(
            (() => {
              const M0 = CurrencySchema
              const M1 = Schema.Unknown.annotate({ jsonSchemaExamples: ['USD'] })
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
                            typeof value === 'object' && value !== null && !Array.isArray(value),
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
          external_customer_id: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'],
            }),
          ),
          billing_entity_code: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['acme_corp'] }),
          ),
          months: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [12] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OverdueBalancesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnalyticsUsage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          time_granularity: Schema.Literals(['daily', 'weekly', 'monthly'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('daily')))
            .annotate({ jsonSchemaExamples: ['monthly'] }),
          currency: Schema.optionalKey(
            (() => {
              const M0 = CurrencySchema
              const M1 = Schema.Unknown.annotate({ jsonSchemaExamples: ['USD'] })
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
                            typeof value === 'object' && value !== null && !Array.isArray(value),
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
          from_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2023-11-01'] }),
          ),
          to_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2023-11-30'] }),
          ),
          customer_type: Schema.optionalKey(
            Schema.Literals(['individual', 'company']).annotate({
              jsonSchemaExamples: ['individual'],
            }),
          ),
          external_customer_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['ext-customer-123'] }),
          ),
          customer_country: Schema.optionalKey(
            (() => {
              const M0 = CountrySchema
              const M1 = Schema.Unknown.annotate({ jsonSchemaExamples: ['US'] })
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
                            typeof value === 'object' && value !== null && !Array.isArray(value),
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
          external_subscription_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['ext-subscription-123'] }),
          ),
          is_billable_metric_recurring: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
          ),
          plan_code: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['plan-code-123'] }),
          ),
          billable_metric_code: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['code1'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UsagesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
