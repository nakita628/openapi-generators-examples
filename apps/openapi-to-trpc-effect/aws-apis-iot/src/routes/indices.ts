import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  DescribeIndexResponseSchema,
  GetBucketsAggregationResponseSchema,
  GetCardinalityResponseSchema,
  GetPercentilesResponseSchema,
  GetStatisticsResponseSchema,
  ListIndicesResponseSchema,
  PercentSchema,
  SearchIndexResponseSchema,
  TermsAggregationSchema,
} from '../components'

const t = initTRPC.create()

export const indicesRouter = t.router({
  getIndicesIndexName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9:_-]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeIndexResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndicesBuckets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[a-zA-Z0-9:_-]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'The name of the index to search.' }),
          ),
          queryString: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'The search query string.' }),
          aggregationField: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'The aggregation field.' }),
          queryVersion: Schema.optionalKey(
            Schema.String.annotate({ description: 'The version of the query.' }),
          ),
          bucketsAggregationType: Schema.Struct({
            termsAggregation: Schema.optionalKey(
              (() => {
                const M0 = TermsAggregationSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    'Performs an aggregation that will return a list of buckets. The list of buckets is a ranked list of the number of occurrences of an aggregation field value.',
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
          }).annotate({ description: 'The type of bucketed aggregation performed.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetBucketsAggregationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndicesCardinality: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[a-zA-Z0-9:_-]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'The name of the index to search.' }),
          ),
          queryString: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'The search query string.' }),
          aggregationField: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'The field to aggregate.' }),
          ),
          queryVersion: Schema.optionalKey(
            Schema.String.annotate({ description: 'The query version.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetCardinalityResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndicesPercentiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[a-zA-Z0-9:_-]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'The name of the index to search.' }),
          ),
          queryString: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'The search query string.' }),
          aggregationField: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'The field to aggregate.' }),
          ),
          queryVersion: Schema.optionalKey(
            Schema.String.annotate({ description: 'The query version.' }),
          ),
          percents: Schema.optionalKey(
            Schema.Array(PercentSchema).annotate({
              description: 'The percentile groups returned.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetPercentilesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndicesStatistics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[a-zA-Z0-9:_-]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({
              description:
                'The name of the index to search. The default value is <code>AWS_Things</code>.',
            }),
          ),
          queryString: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({
            description:
              'The query used to search. You can specify "*" for the query string to get the count of all indexed things in your Amazon Web Services account.',
          }),
          aggregationField: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'The aggregation field name.' }),
          ),
          queryVersion: Schema.optionalKey(
            Schema.String.annotate({ description: 'The version of the query used to search.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetStatisticsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nextToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListIndicesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndicesSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[a-zA-Z0-9:_-]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'The search index name.' }),
          ),
          queryString: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({
            description:
              'The search query string. For more information about the search query syntax, see <a href="https://docs.aws.amazon.com/iot/latest/developerguide/query-syntax.html">Query syntax</a>.',
          }),
          nextToken: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The token used to get the next set of results, or <code>null</code> if there are no additional results.',
            }),
          ),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            ).annotate({ description: 'The maximum number of results to return at one time.' }),
          ),
          queryVersion: Schema.optionalKey(
            Schema.String.annotate({ description: 'The query version.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SearchIndexResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
