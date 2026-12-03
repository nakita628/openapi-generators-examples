import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  GetUsageStatisticsResponseSchema,
  GetUsageTotalsResponseSchema,
  OrderBySchema,
  UsageStatisticsFilterSchema,
  UsageStatisticsSortKeySchema,
} from '../components'

const t = initTRPC.create()

export const usageRouter = t.router({
  postUsageStatistics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          filterBy: Schema.optionalKey(
            Schema.Array(UsageStatisticsFilterSchema).annotate({
              description:
                'An array of objects, one for each condition to use to filter the query results. If you specify more than one condition, Amazon Macie uses an AND operator to join the conditions.',
            }),
          ),
          sortBy: Schema.optionalKey(
            Schema.Struct({
              key: Schema.optionalKey(
                (() => {
                  const M0 = UsageStatisticsSortKeySchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The field to sort the results by.',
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
              orderBy: Schema.optionalKey(
                (() => {
                  const M0 = OrderBySchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The sort order to apply to the results, based on the value for the field specified by the key property. Valid values are: ASC, sort the results in ascending order; and, DESC, sort the results in descending order.',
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
                'Specifies criteria for sorting the results of a query for Amazon Macie account quotas and usage data.',
            }),
          ),
          timeRange: Schema.optionalKey(
            Schema.Literals(['MONTH_TO_DATE', 'PAST_30_DAYS']).annotate({
              description:
                'An inclusive time period that Amazon Macie usage data applies to. Possible values are:',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetUsageStatisticsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsage: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ timeRange: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(GetUsageTotalsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
